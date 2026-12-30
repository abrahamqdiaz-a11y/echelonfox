"""Check the production HTML after `npm run build`, without making external requests."""
import html as _html
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, parse_qs

ROOT = Path(__file__).resolve().parents[1]
BUILT = ROOT / '.next/server/app'
BASE = 'https://echelonfox.com'

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.head = False
        self.title = ''
        self.capture_title = False
        self.h1 = 0
        self.meta = {}
        self.canonical = None
        self.links = []
        self.ids = set()
        self.fields = set()
        self.images = []
        self.schemas = []
        self.schema = None
        self.text = []
        self.skip = 0
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == 'head': self.head = True
        if tag == 'title' and self.head: self.capture_title = True
        if tag == 'h1': self.h1 += 1
        if tag == 'img': self.images.append(d)
        if tag == 'meta': self.meta[d.get('name', d.get('property'))] = d.get('content', '')
        if tag == 'link' and d.get('rel') == 'canonical': self.canonical = d['href']
        if tag == 'a' and 'href' in d: self.links.append(d['href'])
        if 'id' in d: self.ids.add(d['id'])
        if tag in ('input', 'textarea') and 'name' in d: self.fields.add(d['name'])
        if tag == 'script' and d.get('type') == 'application/ld+json': self.schema = ''
        if tag in ('script', 'style', 'template'): self.skip += 1
        for key in ('alt', 'title', 'aria-label', 'placeholder'):
            if d.get(key): self.text.append(d[key])

    def handle_data(self, data):
        if self.capture_title: self.title += data
        if self.schema is not None: self.schema += data
        if not self.skip: self.text.append(data)

    def handle_endtag(self, tag):
        if tag == 'head': self.head = False
        if tag == 'title': self.capture_title = False
        if tag in ('script', 'style', 'template') and self.skip: self.skip -= 1
        if tag == 'script' and self.schema is not None:
            self.schemas.append(json.loads(self.schema))
            self.schema = None

def file_for(path):
    return BUILT / ('index.html' if path == '/' else path.strip('/') + '.html')

sitemap = ET.fromstring((BUILT / 'sitemap.xml.body').read_text())
paths = [urlparse(e.text).path or '/' for e in sitemap.findall('.//{*}loc')]
pages = {path: Page(file_for(path).read_text()) for path in paths}
errors = []
def check(condition, message):
    if not condition: errors.append(message)

for path, page in pages.items():
    check(page.h1 == 1, f'{path}: expected one H1, got {page.h1}')
    check(bool(page.title), f'{path}: missing title')
    check(bool(page.meta.get('description')), f'{path}: missing description')
    check(page.canonical == BASE + ('' if path == '/' else path), f'{path}: wrong canonical')
    check(bool(page.meta.get('twitter:title')), f'{path}: missing social title')
    if path != '/':
        check(page.meta.get('twitter:title') != "EchelonFox — Find what’s holding your business back. Build what moves it forward.", f'{path}: inherited homepage social title')
    check(page.meta.get('og:url') == page.canonical, f'{path}: Open Graph URL mismatch')
    check('main' in page.ids, f'{path}: missing skip-link target')
    check(len(page.schemas) >= 2, f'{path}: missing shared structured data')
    for image in page.images:
        check('alt' in image, f'{path}: image missing alt attribute')
        check(bool(image.get('width')) and bool(image.get('height')), f'{path}: image dimensions missing')
        src = image.get('src', '')
        if src.startswith('/_next/image'):
            src = parse_qs(urlparse(src).query).get('url', [''])[0]
        if src.startswith('/') and not src.startswith('/_next/'):
            check((ROOT/'public'/src.lstrip('/')).is_file(), f'{path}: missing image {src}')
    for href in page.links:
        target = urlparse(urljoin(BASE + path, href))
        if target.netloc != 'echelonfox.com': continue
        dest = target.path or '/'
        if dest in pages:
            check(not target.fragment or target.fragment in pages[dest].ids, f'{path}: broken anchor {href}')
        else:
            check((ROOT / 'public' / dest.lstrip('/')).is_file() or dest in ['/subscribe', '/unsubscribe'], f'{path}: unrecognised internal destination {href}')

check(len({p.title for p in pages.values()}) == len(pages), 'Duplicate page titles')
check(len({p.meta['description'] for p in pages.values()}) == len(pages), 'Duplicate descriptions')
check(len(paths) == len(set(paths)), 'Duplicate sitemap entries')
expected = {'name', 'email', 'company', 'website', 'message', 'consent', 'bot-field'}
static_form = Page((ROOT / 'public/netlify-forms.html').read_text())
for path in ['/', '/contact']:
    check(expected <= pages[path].fields, f'{path}: missing form fields {expected-pages[path].fields}')
check(expected <= static_form.fields, 'Netlify definition does not match contact fields')
check(static_form.meta.get('robots') == 'noindex, nofollow', 'Netlify definition should not be indexed')
subscribe = Page(file_for('/subscribe').read_text())
check(subscribe.canonical == BASE+'/subscribe', 'Subscription canonical mismatch')
check('noindex' in subscribe.meta.get('robots', ''), 'Subscription must remain noindex')
check('/work/beauty-barber-supply-wholesaler' not in paths, 'Unpublished case exposed')
# Service, ad-channel and article pages carry their own structured data.
for path in paths:
    if path.startswith('/whats-included/'):
        check(any(s.get('@type') == 'Service' for s in pages[path].schemas), f'{path}: missing Service schema')
        check('/contact' in pages[path].links, f'{path}: missing Book a call button')
        check('/custom' in pages[path].links, f'{path}: breadcrumb should lead back to /custom')
    if path.startswith('/services/'):
        check(any(s.get('@type') == 'Service' for s in pages[path].schemas), f'{path}: missing Service schema')
        check(any(s.get('@type') == 'FAQPage' for s in pages[path].schemas), f'{path}: missing FAQ schema')
        check('/audit' in pages[path].links, f'{path}: missing audit button')
        check('Example' in ' '.join(pages[path].text), f'{path}: example screen must be labelled Example')
    check(not (path.startswith(('/insights', '/what-we-do')) or path == '/services' or path == '/work' or path.startswith('/work/')), f'{path}: retired URL in sitemap')
expected_paths = ['/', '/how-it-works', '/audit', '/custom', '/pricing', '/website-check',
    '/services/get-found', '/services/catch-every-lead', '/services/answer-day-and-night', '/services/follow-up',
    '/services/signs-that-talk-back', '/services/sell-more-online', '/services/hire-faster', '/results', '/workshops', '/workshops/sales', '/workshops/ai-for-teams',
    '/resources', '/fractional-cmo', '/fractional-cmo/cost', '/fractional-cmo/first-90-days', '/tools', '/tools/ai-search-check',
    '/try-one-task', '/nonprofits', '/newsletter', '/contact', '/terms', '/privacy', '/about',
    '/whats-included/paid-ads/google-ads', '/whats-included/paid-ads/reddit-ads', '/whats-included/paid-ads/chatgpt-ads']
for p in expected_paths:
    check(p in pages, f'{p}: missing from sitemap')
check(sum(1 for p in paths if p.startswith('/whats-included/') and p.count('/') == 2) == 12, 'expected 12 service pages')

# Every public page ends with exactly one closing call to action: the free audit,
# or "Book a call" on custom growth pages.
custom_pages = ('/custom', '/try-one-task', '/nonprofits', '/workshops', '/fractional-cmo', '/whats-included/')
for path, page in pages.items():
    if path in ('/contact', '/privacy', '/terms', '/audit'): continue
    text = file_for(path).read_text()
    check(text.count('id="closing-title"') == 1, f'{path}: missing or repeated closing call to action')
    if path.startswith(custom_pages):
        check('>Let’s see if we’re a good fit.</h2>' in text, f'{path}: custom page should keep the Book a call closing')
    else:
        check('>How much business is your website missing?</h2>' in text, f'{path}: closing should ask for the free audit')

# Copy rules.
banned = ['owner-led', 'leverage', 'unlock', 'synergy', 'omnichannel', 'funnel', 'conversion rate optimization', 'game-changer', 'supercharge', 'world-class', 'cutting-edge', 'Revenue Leak Diagnostic']
for path in paths:
    if path in ('/privacy', '/terms'): continue
    text = ' '.join(pages[path].text)
    for word in banned:
        check(word.lower() not in text.lower(), f'{path}: banned phrase "{word}"')

# Prices: the three plans, the add-ons and the custom price, nothing invented.
home, pricing = ' '.join(pages['/'].text), ' '.join(pages['/pricing'].text)
for price in ['$300', '$500', '$1,000', '$150', '$200']:
    check(price in home and price in pricing, f'{price} missing from home or pricing')
for path, page in pages.items():
    t = ' '.join(page.text) + ' ' + page.meta.get('description', '')
    check(not re.search(r'\$500[^.$]{0,20}set-?up|set-?up[^.$]{0,20}\$500', t, re.I), f'{path}: the setup fee amount should not be published')
    if not path.startswith('/resources/'):
        check(not re.search(r'\bAbe\b|\bour founder|\ba founder you', t), f'{path}: speak as a company, no founder mentions')
for path in ['/', '/pricing']:
    check('One-time setup fee' in ' '.join(pages[path].text), f'{path}: one-time setup fee missing')
check('$3,200' in ' '.join(pages['/custom'].text), 'custom price missing from /custom')
allowed = {'300', '500', '1,000', '150', '200', '3,200'}
# The demo's example cleaning business quotes its own (example) prices.
demo_allowed = {'140', '170', '155'}
for path, page in pages.items():
    for m in re.finditer(r'\$\s?(\d{1,3}(?:,\d{3})*)', ' '.join(page.text)):
        ok = m.group(1) in allowed or (path == '/how-it-works' and m.group(1) in demo_allowed)
        check(ok, f'{path}: unexpected price "{m.group(0)}"')
check('$3,200' not in home and '$3,200' not in pricing, 'the custom price should only appear with custom work')
# Structured data: FAQPage on home, Service with three USD offers on home and pricing.
for path in ['/', '/pricing']:
    services_ld = [s for s in pages[path].schemas if s.get('@type') == 'Service']
    check(len(services_ld) == 1 and len(services_ld[0].get('offers', [])) == 3, f'{path}: Service schema with 3 offers missing')
    check(all(o.get('priceCurrency') == 'USD' for o in services_ld[0].get('offers', [])) if services_ld else False, f'{path}: offers must be USD')
check(any(s.get('@type') == 'FAQPage' for s in pages['/'].schemas), '/: FAQPage schema missing')
check(any(s.get('@type') == 'Organization' for s in pages['/'].schemas), 'Organization schema missing')
# The audit form and its Netlify definition match.
audit_fields = {'name', 'business', 'website', 'email', 'phone', 'headache', 'bot-field'}
check(audit_fields <= pages['/audit'].fields, f'/audit: missing form fields {audit_fields - pages["/audit"].fields}')
check(audit_fields <= static_form.fields, 'Netlify definition does not match audit fields')
check({'email', 'score', 'answers', 'bot-field'} <= static_form.fields, 'Netlify definition missing website-check fields')
check('/website-check' in pages['/audit'].links, '/audit: missing link to the 2-minute check')
# The homepage: seven sections, every service page still linked, one product showcase.
home_html = file_for('/').read_text()
main_html = re.search(r'<main.*?</main>', home_html, re.S).group(0)
top_sections = re.findall(r'<section class="([^"]*)"[^>]*aria-labelledby="([^"]+)"', main_html)
check([sid for _, sid in top_sections] == ['hero-title', 'benefits-title', 'product-title', 'managed-title', 'price-title', 'faq-title', 'closing-title'], f'/: expected the seven homepage sections in order, got {[sid for _, sid in top_sections]}')
check('<h1' in main_html and main_html.count('<h1') == 1, '/: one H1')
check('Turn your website into your' in home, '/: hero headline missing')
for slug in ['get-found', 'catch-every-lead', 'answer-day-and-night', 'follow-up', 'signs-that-talk-back', 'sell-more-online', 'hire-faster']:
    check(f'href="/services/{slug}"' in home_html, f'/: missing link to /services/{slug}')
check(home_html.count('role="tab"') == 5 and home_html.count('role="tabpanel"') == 5, '/: product showcase should have five tabs and five panels')
for title in ['Answer customers around the clock.', 'Turn visitors into opportunities.', 'Keep the conversation going.', 'Help more customers find you.', 'Know what’s working.']:
    check(title in home_html, f'/: product panel "{title}" should be in the server-rendered HTML')
check('Example conversation' in home and 'Illustrative example data' in home, '/: product examples must be labelled as examples')
for gone in ['See the demo', 'live demo', 'One Trail Pass gives you', 'Field notes from a fox', 'Foxes work nights', 'Tick what']:
    check(gone not in home, f'/: "{gone}" should no longer be on the homepage')
check('newsletter' not in [sid for _, sid in top_sections] and 'name="newsletter"' in home_html, '/: newsletter belongs in the footer')
for anchor in ['product', 'services', 'pricing', 'faq']:
    check(anchor in pages['/'].ids, f'/: #{anchor} anchor missing')
check('/pricing' in pages['/'].links and '/audit' in pages['/'].links, '/: pricing and audit links missing')
# FAQ: at most five questions, and the FAQPage schema matches the visible questions and answers exactly.
faq_ld = [s for s in pages['/'].schemas if s.get('@type') == 'FAQPage']
visible_q = [re.sub(r'<[^>]+>', '', q).strip() for q in re.findall(r'<summary>(.*?)<svg', main_html, re.S)]
visible_a = [re.sub(r'<[^>]+>', '', a) for a in re.findall(r'<details><summary>.*?</summary><div><p>(.*?)</p>', main_html, re.S)]
visible_q = [_html.unescape(q) for q in visible_q]
visible_a = [_html.unescape(a) for a in visible_a]
check(1 <= len(visible_q) <= 5, f'/: expected up to five homepage questions, got {len(visible_q)}')
if faq_ld:
    ld_q = [q['name'] for q in faq_ld[0]['mainEntity']]
    ld_a = [q['acceptedAnswer']['text'] for q in faq_ld[0]['mainEntity']]
    check(ld_q == visible_q and ld_a == visible_a, '/: FAQ schema must match the visible questions and answers')
# /about is live again (it used to redirect to /).
check('moved("/about"' not in (ROOT / 'next.config.ts').read_text(), '/about is a live page and must not redirect')
for anchor, page in [('report', '/how-it-works'), ('faq', '/how-it-works')]:
    check(anchor in pages[page].ids, f'{page}: #{anchor} anchor missing')
# The demo is labelled as a demo, and works without JavaScript (all steps in the HTML).
demo = ' '.join(pages['/how-it-works'].text)
check('Example business and names' in demo, '/how-it-works: demo label missing')
check('demo' in pages['/how-it-works'].ids, '/how-it-works: #demo anchor missing')
check(demo.count('Step ') >= 7, '/how-it-works: demo steps should all be in the HTML for no-JS visitors')
# No chat widget, and no "Ask Foxy" / "Chat now" buttons, until the live chat is set up.
for path in paths:
    t = file_for(path).read_text()
    check('chat-widget' not in t, f'{path}: chat widget rendered without NEXT_PUBLIC_CHAT_WIDGET_SRC')
    check('Ask Foxy' not in t and 'Chat now' not in t, f'{path}: live chat button before the chat exists')
if 'export const testimonials: Testimonial[] = [];' in (ROOT / 'lib/testimonials.ts').read_text():
    check('quote-card' not in file_for('/').read_text(), '/: quotes section shown with no real quotes')

# Retired URLs redirect.
config = (ROOT / 'next.config.ts').read_text()
for src in ['/what-we-do', '/work', '/insights', '/our-approach', '/embedded-growth-team', '/services', '/whats-included', '/check']:
    check(f'moved("{src}"' in config, f'missing redirect for {src}')
check('moved("/pricing"' not in config, '/pricing is a live page and must not redirect')

css = (ROOT / 'app/globals.css').read_text()
check('prefers-reduced-motion' in css, 'Missing reduced-motion handling')
if errors:
    raise SystemExit('\n'.join(errors))
print(f'PASS: {len(paths)} sitemap pages; titles, descriptions, canonicals, social metadata, structured data, internal links and anchors, closing CTA, prices, audit form, demo, chat slot, redirects, form definitions and reduced motion.')
