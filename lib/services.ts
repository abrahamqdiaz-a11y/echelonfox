import type { Service } from "./content-types";

export const services: Service[] = [
  {
    slug: "growth-strategy",
    name: "Growth strategy",
    tab: "Strategy",
    short:
      "A plain-English plan for who you’re selling to, what you say, and where the next customers come from.",
    color: "peach",
    icon: "compass",
    title: "A marketing plan you’ll ((actually use))",
    intro:
      "We work out where your next customers are likely to come from, then turn that into a short plan with clear priorities for each month.",
    aside: "House rule: if the plan won’t fit on one page, it’s two plans.",
    problem: {
      heading: "Busy isn’t the same as going somewhere",
      body: [
        "Most small teams aren’t short of marketing ideas. They’re short of a reason to pick one over another. So a bit of everything gets done, nothing gets done properly, and nobody can say what worked.",
        "A good strategy is mostly saying no. It names the customers you want most, the message that gets their attention, and the two or three channels worth your time right now.",
      ],
      signs: [
        "Every month starts with “so, what should we do this month?”",
        "You’ve tried most channels once and none of them twice.",
        "Sales and marketing describe your ideal customer differently.",
        "Reports exist, but nobody changes anything because of them.",
      ],
    },
    included: [
      {
        title: "Kick-off workshop",
        body: "A working session with you and anyone who talks to customers. We dig into who buys, why they buy, and what nearly stops them.",
      },
      {
        title: "Customer and competitor notes",
        body: "We read your reviews, sales calls, inbox and competitors’ sites so the plan rests on what people actually say, not guesses.",
      },
      {
        title: "Positioning and messaging",
        body: "A clear statement of who you’re for, what you do better and how to say it, written so your whole team can use it.",
      },
      {
        title: "A one-page plan",
        body: "Goals, target customers, chosen channels and the order we’ll tackle them in. Short enough to stick on a wall.",
      },
      {
        title: "Monthly priorities",
        body: "Each month we agree what gets the team’s effort, based on what’s working and what’s changed in your business.",
      },
      {
        title: "Measurement you can read",
        body: "A small set of numbers that tell us whether things are moving, set up so you can check them without a login maze.",
      },
      {
        title: "Quarterly review",
        body: "Every three months we step back, look at results honestly, and rewrite the plan where it needs rewriting.",
      },
    ],
    notIncluded: [
      "Formal market research projects with paid panels or commissioned surveys",
      "Investor decks or business plans for funding rounds",
      "Paid analytics or reporting software, which you subscribe to directly",
    ],
    faqs: [
      {
        q: "Do we need a strategy before you do anything else?",
        a: "No. We usually start a couple of quick, useful jobs in the first weeks while the plan takes shape. The strategy then decides what comes after, so early work doesn’t sit waiting on a document.",
      },
      {
        q: "How is strategy handled within the flat monthly fee?",
        a: "Strategy is part of every month, not a one-off project billed separately. It takes more of our time at the start and at each quarterly review, then settles into a lighter monthly check-in. If you need a bigger strategic piece, such as a new market entry, we agree together what we pause to make room for it.",
      },
      {
        q: "Will you just hand us a long report?",
        a: "No. You get a one-page plan, a messaging guide and a short list of monthly priorities. Anything longer tends to live in a folder nobody opens.",
      },
      {
        q: "What if we disagree with the plan?",
        a: "Good, say so. You know your customers and your business in ways we can’t from the outside. We’ll talk it through and change the plan where your reasoning is better than ours.",
      },
    ],
    metaTitle: "Growth strategy for small businesses | EchelonFox",
    metaDescription:
      "A short, practical marketing plan built from real customer insight, with monthly priorities and quarterly reviews. Part of EchelonFox’s flat monthly fee.",
  },
  {
    slug: "lead-generation",
    name: "Lead generation and SDR work",
    tab: "Leads",
    short:
      "We build the lists, write the outreach, follow up politely, and book qualified meetings into your calendar.",
    color: "mint",
    icon: "magnet",
    title: "More good meetings, ((less chasing))",
    intro:
      "We find the right people, reach out by email and LinkedIn, handle the follow-up, and pass you conversations worth having.",
    aside: "We’d rather book five good calls than fifty awkward ones.",
    problem: {
      heading: "Outreach is a job, and nobody has the time",
      body: [
        "Prospecting is slow, repetitive work. In a small team it usually falls to whoever’s least busy that week, which means it happens in bursts and then stops for a month.",
        "When it does happen, it’s often a big list and a generic email. That burns through good prospects, hurts your sender reputation and leaves everyone convinced outbound doesn’t work.",
      ],
      signs: [
        "Your pipeline depends on referrals you can’t predict.",
        "Outreach starts with good intentions and fades by week three.",
        "Emails land in spam, or you’re not sure where they land.",
        "Nobody follows up after the first message.",
      ],
    },
    included: [
      {
        title: "Target list building",
        body: "We define the companies and roles you want, then build and check contact lists against that brief instead of buying a bulk file.",
      },
      {
        title: "Outbound email sequences",
        body: "Short, specific messages written for each segment, with sensible follow-ups that stop as soon as someone replies.",
      },
      {
        title: "LinkedIn outreach",
        body: "Connection requests and messages that read like a person wrote them, run alongside email so prospects see a consistent story.",
      },
      {
        title: "Reply handling and booking",
        body: "We answer replies, handle the back-and-forth on timing, and put meetings straight into your calendar with notes on each prospect.",
      },
      {
        title: "Deliverability care",
        body: "Separate sending domains where sensible, proper authentication, warm-up, sending limits and regular checks so your messages reach inboxes.",
      },
      {
        title: "Compliance and consent",
        body: "We follow the spam and privacy rules that apply to you, such as CAN-SPAM, GDPR and PECR, with clear opt-outs and suppression lists.",
      },
      {
        title: "Pipeline reporting",
        body: "A simple view of who was contacted, who replied and which meetings came from where, kept tidy in your CRM.",
      },
    ],
    notIncluded: [
      "Data and outreach software subscriptions, which you pay for directly",
      "Running your sales calls or closing deals for you",
      "Bought bulk lists or cold calling at volume",
    ],
    faqs: [
      {
        q: "Do you take the sales calls too?",
        a: "No. We book the meetings and brief you on each prospect, then you or your team run the call. You know your offer best, and buyers want to talk to the people they’ll work with.",
      },
      {
        q: "How does lead generation fit within the flat monthly fee?",
        a: "Outreach runs as one of the priorities we agree each month. If you want more volume than the agreed focus allows, we either shift effort from another service for a while or talk through adding a dedicated SDR arrangement. We’ll be upfront about what a given level of effort can realistically cover.",
      },
      {
        q: "Will cold outreach damage our email reputation?",
        a: "It can if it’s done carelessly, which is why we usually send from a separate domain, keep volumes modest and watch bounce and complaint rates. Your main domain and day-to-day email stay protected.",
      },
      {
        q: "Is cold email legal where we are?",
        a: "In most places, yes, within rules. Those rules differ by country and by whether you’re contacting businesses or individuals. We check what applies to you before anything is sent and build opt-outs into every message.",
      },
      {
        q: "What software will we need?",
        a: "Usually a data source for contacts, a sending tool and your CRM. We’ll recommend options that suit your size and budget, and the subscriptions sit in your name so you keep everything if we part ways.",
      },
    ],
    metaTitle: "Lead generation and SDR support | EchelonFox",
    metaDescription:
      "List building, outbound email and LinkedIn outreach, follow-up and meeting booking, run carefully with good deliverability and proper consent rules.",
  },
  {
    slug: "email-lifecycle",
    name: "Email and lifecycle",
    tab: "Email",
    short:
      "Newsletters, welcome series and automated nudges that keep customers and leads hearing from you at the right moments.",
    color: "sky",
    icon: "envelope",
    title: "Emails people ((actually open))",
    intro:
      "We plan, write and send the emails that turn sign-ups into customers and customers into regulars, with automation doing the repetitive bits.",
    aside: "If we wouldn’t read it on our phones, it doesn’t get sent.",
    problem: {
      heading: "Your list is quietly going cold",
      body: [
        "You’ve collected email addresses for years. Some get a newsletter when someone remembers. Most get nothing at all, so by the time you do write, half of them have forgotten who you are.",
        "Meanwhile the useful moments slip past: the new sign-up who needed a welcome, the customer who was ready to buy again, the lead who went quiet after one call.",
      ],
      signs: [
        "Your last newsletter went out longer ago than you’d like to admit.",
        "New subscribers get one automatic email, then silence.",
        "You don’t know which emails lead to sales.",
        "The list is full of addresses that never open anything.",
      ],
    },
    included: [
      {
        title: "Email plan",
        body: "Which emails to send, to whom and when, mapped to where people are in their journey with you.",
      },
      {
        title: "Regular newsletters",
        body: "Written, designed and scheduled on a rhythm you can keep, with something useful in every issue rather than filler.",
      },
      {
        title: "Automated journeys",
        body: "Welcome series, post-purchase follow-ups, re-engagement and lead nurture sequences that run without anyone pressing send.",
      },
      {
        title: "Segmentation",
        body: "Splitting your list by interest, stage or behaviour so people get messages that fit them instead of everything.",
      },
      {
        title: "Templates that work everywhere",
        body: "Clean, branded templates tested across common inboxes and phones, easy for your team to reuse.",
      },
      {
        title: "List hygiene and deliverability",
        body: "Authentication checks, bounce handling and pruning inactive contacts so your emails keep reaching inboxes.",
      },
      {
        title: "Testing and reporting",
        body: "Simple tests on subject lines and offers, plus reports that focus on clicks, replies and sales rather than vanity numbers.",
      },
    ],
    notIncluded: [
      "Your email platform subscription, paid directly to the provider",
      "Buying or renting email lists",
      "Complex custom-coded integrations between systems",
    ],
    faqs: [
      {
        q: "Which email platform do you use?",
        a: "Whichever suits you. We’re comfortable in the common ones and will happily work with what you already have. If it’s holding you back, we’ll explain why and suggest a move, but we won’t switch for the sake of it.",
      },
      {
        q: "How often should we be emailing?",
        a: "As often as you have something worth saying and can keep it up. For many businesses that’s every two to four weeks, plus automated emails triggered by what people do. Consistency matters more than frequency.",
      },
      {
        q: "What if we want more email work than the monthly plan covers?",
        a: "Email is one of the services included in the flat monthly fee, and its share of our time is set when we agree priorities each month. For a busy period, like a product launch, we can lean into email and ease off elsewhere. If you need a permanently heavier load, we’ll talk about it openly first.",
      },
      {
        q: "Can you clean up our messy list?",
        a: "Yes. We remove bounced and long-inactive addresses, fix duplicates and check consent records where possible. A smaller, healthier list usually performs better than a big tired one.",
      },
    ],
    metaTitle: "Email marketing and lifecycle journeys | EchelonFox",
    metaDescription:
      "Newsletters, welcome series and automated email journeys planned, written and sent for you, with clean lists, good deliverability and honest reporting.",
  },
  {
    slug: "crm-automation",
    name: "CRM and automation",
    tab: "CRM",
    short:
      "A tidy CRM and sensible automations so leads don’t slip, follow-ups happen, and you can see what’s going on.",
    color: "lilac",
    icon: "gears",
    title: "A CRM your team ((won’t dodge))",
    intro:
      "We set up, tidy and automate your CRM so every lead has an owner, every follow-up has a date, and reports tell the truth.",
    aside: "A CRM is only as good as the last thing someone typed in.",
    problem: {
      heading: "Leads live in five places and none of them agree",
      body: [
        "Some contacts are in the CRM, some in a spreadsheet, some in someone’s inbox. Form enquiries arrive by email and get forwarded around. Nobody’s quite sure who’s following up with whom.",
        "So people stop trusting the system and stop updating it, which makes it even less useful. Reports become guesswork, and good leads go quiet without anyone noticing.",
      ],
      signs: [
        "You’ve paid for a CRM that half the team ignores.",
        "Website enquiries arrive as emails someone has to copy over.",
        "Nobody can say how many deals are open right now.",
        "Follow-ups depend on someone remembering.",
      ],
    },
    included: [
      {
        title: "CRM audit and clean-up",
        body: "We review fields, pipelines and data, remove duplicates and clutter, and fix what makes the system awkward to use.",
      },
      {
        title: "Pipeline design",
        body: "Clear deal stages that match how you actually sell, so everyone uses the same words for the same thing.",
      },
      {
        title: "Lead capture and routing",
        body: "Website forms, booking tools and ad leads flowing straight into the CRM and to the right person, with nothing copied by hand.",
      },
      {
        title: "Follow-up automation",
        body: "Tasks, reminders and simple email sequences that trigger from what happens in the pipeline, so nothing falls through.",
      },
      {
        title: "Integrations",
        body: "Connecting your CRM to your email platform, calendar and other tools using built-in connectors or no-code automation tools.",
      },
      {
        title: "Dashboards",
        body: "A handful of reports showing leads, deals and sources, set up so you can check them in a couple of minutes.",
      },
      {
        title: "Team training",
        body: "Short, practical sessions and written how-tos so your team knows what to do and why it matters.",
      },
    ],
    notIncluded: [
      "CRM and automation software licences, paid directly by you",
      "Large custom software builds or bespoke database development",
      "Migrating very large or heavily customised legacy systems without a separate scoped project",
    ],
    faqs: [
      {
        q: "Which CRM should we use?",
        a: "It depends on your size, how you sell and what you already pay for. We’ll recommend something that fits rather than the most powerful option. Often the right answer is to fix the CRM you already have.",
      },
      {
        q: "Can you move us from spreadsheets to a CRM?",
        a: "Yes. We’ll clean and import your data, set up the pipeline and train your team. We keep the first version simple so people actually start using it.",
      },
      {
        q: "How does CRM work fit within the flat fee?",
        a: "CRM and automation are included in the one flat monthly fee alongside everything else. The heavy lifting usually happens in the first couple of months, then it shifts to small improvements and upkeep. If a big migration or rebuild comes up, we plan it with you and adjust other priorities for those weeks.",
      },
      {
        q: "Will automation make us feel robotic to customers?",
        a: "Not if it’s done well. We automate the admin, like reminders, routing and record updates, and keep the human conversations human. Automated emails are written to sound like you.",
      },
    ],
    metaTitle: "CRM setup, clean-up and automation | EchelonFox",
    metaDescription:
      "CRM audits, pipeline design, lead routing and follow-up automation for small teams, so leads have owners, follow-ups happen and reports make sense.",
  },
  {
    slug: "copywriting-content",
    name: "Copywriting and content",
    tab: "Copy",
    short:
      "Clear, specific writing for your website, emails, articles and sales materials, in a voice that sounds like you.",
    color: "butter",
    icon: "pencil",
    title: "Words that sound ((like you))",
    intro:
      "We write the pages, articles, emails and sales materials your business needs, and we make them clear enough that people keep reading.",
    aside: "First drafts are allowed to be bad. Final drafts aren’t.",
    problem: {
      heading: "Everyone agrees the words need work. Nobody has time to write them.",
      body: [
        "Your website copy was written in a rush years ago. Your blog has three posts. Sales materials get rewritten from scratch every time someone needs one.",
        "And when copy does get written, it often drifts into vague phrases that could describe any company. Readers skim past it, because it doesn’t tell them anything they can use.",
      ],
      signs: [
        "Your homepage could belong to any of your competitors.",
        "The blog stopped after a few posts.",
        "Each salesperson describes your offer differently.",
        "You keep meaning to “sort the website words out”.",
      ],
    },
    included: [
      {
        title: "Website copy",
        body: "Homepages, service pages and landing pages written around what your customers care about, with clear next steps.",
      },
      {
        title: "Articles and guides",
        body: "Useful pieces that answer real customer questions, planned with search in mind and written to be worth reading.",
      },
      {
        title: "Sales materials",
        body: "Case study write-ups, one-pagers, proposal templates and pitch copy your team can reuse without starting from zero.",
      },
      {
        title: "Tone of voice guide",
        body: "A short guide to how you sound, with examples, so anyone writing for you can stay consistent.",
      },
      {
        title: "Editing and rewrites",
        body: "Sharpening drafts from your team, cutting the waffle and keeping the expertise.",
      },
      {
        title: "Interviews with your experts",
        body: "We talk to the people who know the subject, then turn what they say into content, so it carries real knowledge without eating their week.",
      },
    ],
    notIncluded: [
      "Books, long reports or technical manuals",
      "Professional translation into other languages",
      "Paid stock imagery or content tool subscriptions",
    ],
    faqs: [
      {
        q: "Do you use AI to write?",
        a: "We use AI tools for research, outlines and checking, but a person writes and edits everything we deliver. Every piece is checked for accuracy and for sounding like you before it reaches you.",
      },
      {
        q: "How will you learn enough about our industry?",
        a: "By reading your existing materials, listening to sales calls where possible and interviewing your experts. We ask lots of questions early on so the writing is specific, not generic.",
      },
      {
        q: "How much content do we get under the flat monthly fee?",
        a: "There isn’t a fixed word count. Copywriting is one of the included services, and each month we agree what matters most, whether that’s a new landing page, two articles or a full sales deck. If you need a big push, like a full website rewrite, we shift effort toward writing for that stretch.",
      },
      {
        q: "Who has final say on the words?",
        a: "You do. We’ll explain our choices and push back when something might hurt clarity, but it’s your business and your name on it.",
      },
    ],
    metaTitle: "Copywriting and content writing services | EchelonFox",
    metaDescription:
      "Website copy, articles, sales materials and tone of voice guides written by people, in a voice that sounds like your business and helps buyers decide.",
  },
  {
    slug: "campaign-creative",
    name: "Campaign creative",
    tab: "Creative",
    short:
      "Ad designs, social graphics, short videos and campaign ideas that look like you and get noticed.",
    color: "rose",
    icon: "palette",
    title: "Campaigns people ((stop for))",
    intro:
      "We come up with campaign ideas and make the designs, graphics and short videos that carry them across ads, social and email.",
    aside: "If it looks like everyone else’s ad, we bin it and start again.",
    problem: {
      heading: "Your ads look like a template, because they are",
      body: [
        "Creative is often the last thing sorted. Someone grabs a template the night before launch, adds a logo, and hopes for the best. The result looks fine and gets scrolled straight past.",
        "Without a clear idea behind it, each campaign starts from scratch too. Nothing builds on what came before, and your brand never quite looks like itself.",
      ],
      signs: [
        "Your ads reuse the same three images.",
        "Each campaign looks like it came from a different company.",
        "Creative is the bottleneck every time you launch something.",
        "Nobody tests new versions once an ad is live.",
      ],
    },
    included: [
      {
        title: "Campaign concepts",
        body: "A central idea for each campaign, with headlines and visual direction, so every piece pulls in the same direction.",
      },
      {
        title: "Ad creative",
        body: "Static, carousel and simple motion ads sized for the platforms you use, with several variations for testing.",
      },
      {
        title: "Social graphics",
        body: "Posts and templates for LinkedIn and other channels, designed to match your brand and easy to reuse.",
      },
      {
        title: "Short-form video edits",
        body: "Editing footage you supply or stock clips into short videos with captions, ready for ads and social.",
      },
      {
        title: "Landing page visuals",
        body: "Graphics and layouts that keep a campaign consistent from the first ad to the page people land on.",
      },
      {
        title: "Creative testing",
        body: "Planned tests of messages and visuals, with notes on what to keep, change or drop next time.",
      },
    ],
    notIncluded: [
      "Location photography or video shoots with crews",
      "Full brand identity projects such as new logos",
      "Licensed stock, music or font purchases",
      "Printing costs for physical materials",
    ],
    faqs: [
      {
        q: "Do you do photo and video shoots?",
        a: "We don’t run location shoots ourselves. We can plan a shoot, write a shot list and brief a local photographer or videographer, then edit what they deliver. The shoot itself is billed separately by whoever you hire.",
      },
      {
        q: "Can you work with our existing brand guidelines?",
        a: "Yes, and we prefer to. If you don’t have guidelines, we’ll set out a simple, practical version as we go so everything stays consistent.",
      },
      {
        q: "How much creative is included in the flat fee?",
        a: "Campaign creative is one of the 12 services covered by the one monthly fee. The volume depends on what we’ve agreed to prioritise that month, so a launch month might be heavy on creative and a quieter month lighter. If you need a lot more for a while, we rebalance with you rather than sending a surprise invoice.",
      },
      {
        q: "Do you use AI image tools?",
        a: "Sometimes, for concepts or simple background elements, and only where usage rights are clear. We don’t pass off AI images as real photos of your team, products or customers.",
      },
    ],
    metaTitle: "Campaign creative, ad design and video | EchelonFox",
    metaDescription:
      "Campaign ideas, ad designs, social graphics and short video edits made to match your brand and tested properly, so your campaigns stand out in the feed.",
  },
  {
    slug: "linkedin",
    name: "LinkedIn",
    tab: "LinkedIn",
    short:
      "Company page and founder posts, profile tidy-ups and steady activity that builds trust with the people who buy from you.",
    color: "sage",
    icon: "handshake",
    title: "LinkedIn that feels ((less awkward))",
    intro:
      "We help you and your team show up on LinkedIn with useful posts, sharper profiles and real conversations, without it taking over your week.",
    aside: "Nobody needs another “humbled to announce”. Say something useful.",
    problem: {
      heading: "You know you should post. You don’t.",
      body: [
        "Your buyers are on LinkedIn, and so are your competitors. You’ve been told to post more, but it feels uncomfortable, takes ages, and the last few posts got three likes from colleagues.",
        "So the company page sits quiet, profiles are out of date, and the people who might hire you see nothing that makes them think of you.",
      ],
      signs: [
        "The company page last posted a job ad.",
        "Your founder’s headline still mentions a previous role.",
        "Posting happens in bursts, then stops for months.",
        "Comments and messages go unanswered.",
      ],
    },
    included: [
      {
        title: "Profile improvements",
        body: "Rewriting headlines, about sections and featured content for you and key team members so profiles say what you do.",
      },
      {
        title: "Company page management",
        body: "Regular posts, updated details and a page that looks cared for when buyers check you out.",
      },
      {
        title: "Ghostwritten posts",
        body: "Posts drafted from short conversations with you, in your voice, for you to approve and publish.",
      },
      {
        title: "Content calendar",
        body: "A simple plan of topics and timing that ties posts to what you’re trying to achieve that month.",
      },
      {
        title: "Engagement support",
        body: "Guidance on commenting and joining conversations, plus help spotting people worth connecting with.",
      },
      {
        title: "Simple reporting",
        body: "Notes on which posts led to conversations, profile visits or enquiries, not just impressions.",
      },
    ],
    notIncluded: [
      "LinkedIn Premium, Sales Navigator or other paid LinkedIn subscriptions",
      "LinkedIn ad spend, which is paid directly to LinkedIn",
      "Buying followers or engagement, which we won’t do",
    ],
    faqs: [
      {
        q: "Will you post as me?",
        a: "We draft posts in your voice, and you approve them. Some clients publish themselves, others give us access to schedule approved posts. Either way, nothing goes out under your name without your say-so.",
      },
      {
        q: "How much of my time will it take?",
        a: "Usually a short call every couple of weeks plus a few minutes to review drafts. We do the writing and planning, and you bring the opinions and stories that make posts worth reading.",
      },
      {
        q: "Is LinkedIn work part of the flat monthly fee?",
        a: "Yes, it’s one of the 12 included services. How much we do in a given month depends on the priorities we agree together. If you want LinkedIn to become a main focus for a while, we move effort over to it and tell you what eases off in return.",
      },
      {
        q: "Do you run LinkedIn outreach too?",
        a: "Outreach and booking meetings sit under our lead generation and SDR work. The two fit well together: posts build familiarity, and outreach starts conversations with people who’ve already seen your name.",
      },
    ],
    metaTitle: "LinkedIn content and profile support | EchelonFox",
    metaDescription:
      "Ghostwritten LinkedIn posts, profile rewrites and company page management that help founders and teams build trust with buyers without losing hours a week.",
  },
  {
    slug: "website-design",
    name: "Website design",
    tab: "Web design",
    short:
      "Clear, fast websites and landing pages designed around what your visitors need to know before they get in touch.",
    color: "sand",
    icon: "layout",
    title: "A website that does its ((actual job))",
    intro:
      "We design and build websites and landing pages that explain what you do quickly, look the part and make it easy to take the next step.",
    aside: "Pretty is nice. Clear is better. Both is the goal.",
    problem: {
      heading: "Your website is costing you enquiries",
      body: [
        "Visitors arrive, can’t work out quickly whether you’re right for them, and leave. Maybe the site is slow on phones, maybe the contact form is buried, maybe it still describes the business you were five years ago.",
        "You’d like to fix it, but a redesign sounds like six months of meetings and a big bill. So the old site stays up, and keeps underselling you.",
      ],
      signs: [
        "You apologise for your website before sending people to it.",
        "It’s slow or fiddly on a phone.",
        "Making a simple change means waiting on a developer.",
        "You can’t tell which pages lead to enquiries.",
      ],
    },
    included: [
      {
        title: "Discovery and site map",
        body: "Working out who visits, what they need and which pages matter, before any design starts.",
      },
      {
        title: "Wireframes and design",
        body: "Page layouts and visual design that fit your brand, reviewed with you at each stage.",
      },
      {
        title: "Build on a sensible platform",
        body: "Usually a popular content management system your team can update without calling us for every comma.",
      },
      {
        title: "Mobile and accessibility",
        body: "Pages that work on phones and follow accessibility basics, like readable text, contrast and keyboard use.",
      },
      {
        title: "Speed and SEO foundations",
        body: "Fast loading, clean structure, redirects from old pages and the technical basics search engines expect.",
      },
      {
        title: "Landing pages",
        body: "Focused pages for campaigns and ads, built to test and change quickly.",
      },
      {
        title: "Tracking set-up",
        body: "Analytics and conversion tracking so we can see what visitors do and which pages bring enquiries.",
      },
    ],
    notIncluded: [
      "Hosting, domain and premium plugin or theme costs, paid directly by you",
      "Large custom web applications, portals or complex e-commerce builds",
      "Location photography for the site",
    ],
    faqs: [
      {
        q: "How long does a new website take?",
        a: "A small business site often takes somewhere between six and twelve weeks, depending on size, content and how quickly decisions get made. We’ll give you a realistic timeline once we’ve seen what’s involved.",
      },
      {
        q: "Is a full website build really covered by the flat fee?",
        a: "Website design is included in the one flat monthly fee, but a full rebuild takes a big share of our time while it’s happening. We plan it together, so other services may run lighter for those months. Very large or highly custom builds would need a separate conversation before we start.",
      },
      {
        q: "Who owns the website?",
        a: "You do. The domain, hosting account and site are set up in your name, and you keep everything if we stop working together.",
      },
      {
        q: "Can you improve our current site instead of starting again?",
        a: "Often, yes. If the foundations are sound, targeted improvements to key pages can make a real difference faster than a rebuild. We’ll tell you honestly which route makes more sense.",
      },
    ],
    metaTitle: "Website design for small businesses | EchelonFox",
    metaDescription:
      "Websites and landing pages designed and built to explain what you do quickly, work well on phones, load fast and make it easy for visitors to get in touch.",
  },
  {
    slug: "website-management",
    name: "Website management",
    tab: "Web care",
    short:
      "Updates, backups, fixes, small changes and speed checks, so your website stays healthy and you stop worrying about it.",
    color: "mint",
    icon: "wrench",
    title: "Your website, ((looked after))",
    intro:
      "We keep your site updated, backed up, quick and working, and we handle the small changes you never get round to.",
    aside: "Backups are boring right up until the day they aren’t.",
    problem: {
      heading: "Websites don’t stay fixed on their own",
      body: [
        "Plugins need updating, forms quietly break, pages slow down and security patches pile up. None of it is urgent until suddenly it is, usually on a Friday afternoon.",
        "And the small changes, a new team photo, an updated price, a fresh banner, sit in a list because nobody’s sure who’s meant to do them or how.",
      ],
      signs: [
        "You’re not sure when the site was last backed up.",
        "A form broke and you found out from a customer.",
        "Updates show warnings nobody wants to click.",
        "Small edits wait weeks for someone to make them.",
      ],
    },
    included: [
      {
        title: "Hosting coordination",
        body: "We liaise with your hosting provider, keep an eye on plans and renewals, and sort issues on your behalf.",
      },
      {
        title: "Updates and security",
        body: "Regular core, theme and plugin updates, tested so they don’t break anything, plus basic security hardening.",
      },
      {
        title: "Backups",
        body: "Scheduled backups stored separately from your site, with restores tested now and then so we know they work.",
      },
      {
        title: "Uptime checks",
        body: "Monitoring that alerts us if your site goes down, so we can respond quickly.",
      },
      {
        title: "Fixes",
        body: "Broken links, misbehaving forms, layout glitches and error messages tracked down and sorted.",
      },
      {
        title: "Small changes",
        body: "Text edits, new images, extra pages and updated details handled as part of the routine.",
      },
      {
        title: "Speed tuning",
        body: "Image compression, caching and clean-up of heavy scripts so pages load quickly, especially on phones.",
      },
    ],
    notIncluded: [
      "Hosting fees, domain renewals and premium plugin licences",
      "Major redesigns or new features, which come under website design",
      "Recovering sites from serious breaches on platforms we don’t manage without a separate plan",
    ],
    faqs: [
      {
        q: "Do you host our website?",
        a: "No. Your site stays with a hosting provider in your name, and we manage the relationship and technical side for you. That way you always own and control it.",
      },
      {
        q: "What happens if the site goes down?",
        a: "Our monitoring alerts us, and we start investigating with your host straight away. We’ll keep you updated in plain English and tell you what caused it once it’s fixed.",
      },
      {
        q: "Is there a limit on small changes under the flat fee?",
        a: "There’s no fixed ticket count. Website management is included in the flat monthly fee, and routine changes are part of it. If requests grow into something bigger, like a new section or feature, we plan it as part of that month’s priorities.",
      },
      {
        q: "Which platforms do you manage?",
        a: "We work with the common content management systems and site builders. If yours is unusual or heavily custom, we’ll look at it first and tell you honestly whether we’re the right people to look after it.",
      },
    ],
    metaTitle: "Website management, updates and care | EchelonFox",
    metaDescription:
      "Hosting coordination, updates, backups, uptime checks, fixes, speed tuning and small changes, so your website stays healthy and you can stop worrying.",
  },
  {
    slug: "paid-ads",
    name: "Paid ads",
    tab: "Ads",
    short:
      "Search, social and newer ad channels planned, built and tuned carefully, so every bit of budget has a clear job.",
    color: "peach",
    icon: "megaphone",
    title: "Ad spend with ((a purpose))",
    intro:
      "We plan, set up and manage paid campaigns across Google, Reddit and ChatGPT, starting small and growing what works.",
    aside: "House rule: if it can’t be measured, it gets a second look.",
    problem: {
      heading: "Ads are easy to start and easy to waste",
      body: [
        "Any platform will happily take your money. The tricky part is spending it on the right people, with the right message, and knowing what you got back.",
        "Many small businesses run ads on autopilot: broad targeting, one ad, no conversion tracking. It feels like activity, but nobody can say whether it’s paying its way.",
      ],
      signs: [
        "You can’t say how many enquiries last month’s ads brought in.",
        "The same ad has run, unchanged, for months.",
        "Your ad account was set up by someone who’s since left.",
        "Recommendations from the platform get accepted without question.",
      ],
    },
    included: [
      {
        title: "Channel planning",
        body: "Choosing where to advertise based on your audience, budget and goals, not on which platform is fashionable.",
      },
      {
        title: "Tracking set-up",
        body: "Conversion tracking, tags and analytics checked before any money is spent, so results can be measured.",
      },
      {
        title: "Campaign build",
        body: "Account structure, audiences, keywords and ads built carefully, with sensible budgets and limits.",
      },
      {
        title: "Ad copy and creative",
        body: "Ads written and designed for each platform, with variations to test, working alongside our creative team.",
      },
      {
        title: "Ongoing management",
        body: "Regular checks on search terms, audiences, bids and budgets, with changes made for clear reasons.",
      },
      {
        title: "Landing page advice",
        body: "Recommendations, and often the pages themselves, so the click leads somewhere that makes sense.",
      },
      {
        title: "Plain reporting",
        body: "What was spent, what came back and what we’re changing next, without the jargon.",
      },
    ],
    notIncluded: [
      "Ad spend, which you pay directly to each platform",
      "Third-party ad or tracking software subscriptions",
      "Video or photo shoots for ad creative",
    ],
    faqs: [
      {
        q: "How much should we spend on ads?",
        a: "Enough to learn something, and no more until it’s working. We’ll suggest a starting budget based on your market and goals, then adjust once we have real data. You set the ceiling, always.",
      },
      {
        q: "Is ad management included, or is it a percentage of spend?",
        a: "Managing your ads is included in the one flat monthly fee, not charged as a percentage of spend. Your ad budget is paid directly to the platforms. If you run many channels at once, we’ll agree which get the most attention each month so nothing is managed half-heartedly.",
      },
      {
        q: "Which platforms do you work with?",
        a: "Google Ads, Reddit Ads and ads in ChatGPT, where that format is open to your account and suits you. We recommend the ones that fit your audience rather than spreading thin across all three.",
      },
      {
        q: "Who owns the ad accounts?",
        a: "You do. Accounts sit in your name with your payment details, and we’re given access as managers. If we ever part ways, everything, including the history, stays with you.",
      },
    ],
    metaTitle: "Paid ads management for small businesses | EchelonFox",
    metaDescription:
      "Google, Reddit and ChatGPT ads planned and managed carefully, with proper tracking and clear reporting. Ad spend is paid directly by you.",
  },
  {
    slug: "seo",
    name: "SEO",
    tab: "SEO",
    short:
      "Technical fixes, useful pages and local search work that help the right people find you on Google.",
    color: "sky",
    icon: "magnifier",
    title: "Easier to find on ((search))",
    intro:
      "We fix what’s holding your site back, write pages that answer what people search for, and build your reputation online, one steady step at a time.",
    aside: "SEO is a slow trail. We keep walking it anyway.",
    problem: {
      heading: "People are searching. They’re finding someone else.",
      body: [
        "Your customers type their problem into Google, and your competitors show up instead. Sometimes your site has technical issues hiding it, sometimes it just doesn’t have pages about what people search for.",
        "SEO advice online is noisy and often contradictory, so it’s hard to know what’s worth doing. Meanwhile months go by and nothing changes.",
      ],
      signs: [
        "You don’t appear when you search for your own services.",
        "Your Google Business Profile is incomplete or out of date.",
        "Site traffic has flattened or slowly dropped.",
        "You’ve been sent SEO reports you couldn’t understand.",
      ],
    },
    included: [
      {
        title: "Technical audit and fixes",
        body: "Checking crawlability, indexing, speed, broken links and structure, then fixing what matters most first.",
      },
      {
        title: "Keyword and topic research",
        body: "Finding the searches your customers actually make and which ones are realistic for you to compete on.",
      },
      {
        title: "On-page improvements",
        body: "Better titles, headings, internal links and content on your key pages, written for people first.",
      },
      {
        title: "New content",
        body: "Service pages, guides and articles planned to answer real questions and match search intent.",
      },
      {
        title: "Local SEO",
        body: "Google Business Profile care, consistent business listings and review requests for businesses that serve an area.",
      },
      {
        title: "Earning links and mentions",
        body: "Outreach for genuine mentions, partner links and directory listings, never bought links.",
      },
      {
        title: "Progress reporting",
        body: "Rankings, search traffic and enquiries from organic search, explained in plain language.",
      },
    ],
    notIncluded: [
      "Paid SEO tool subscriptions, if you want your own logins",
      "Buying links or any tactics that break search engine guidelines",
      "Large-scale technical rebuilds of complex sites",
    ],
    faqs: [
      {
        q: "How long before SEO makes a difference?",
        a: "Technical fixes can help within weeks, but steady gains usually take several months. It depends on your competition, your site’s history and how much content is needed. We’ll show progress along the way, not just at the end.",
      },
      {
        q: "Can you guarantee first place on Google?",
        a: "No, and be wary of anyone who does. Nobody controls Google’s rankings. We focus on the things that make good rankings more likely and report honestly on where you stand.",
      },
      {
        q: "How does SEO fit into the flat monthly fee?",
        a: "SEO is one of the 12 included services, and it often runs steadily in the background alongside other work. In months where search is the priority, like after a new site launches, we give it more time. If you need a big content push, we agree what to scale back while it happens.",
      },
      {
        q: "Is SEO different from AI search?",
        a: "They overlap a lot, since AI tools often draw on pages that rank well. AI search adds a few extra steps, like making your business easy to describe and quote. We cover that under our AI search service.",
      },
    ],
    metaTitle: "SEO services for small businesses | EchelonFox",
    metaDescription:
      "Technical fixes, keyword research, useful content and local SEO that help the right customers find your business on Google, with plain-English reporting.",
  },
  {
    slug: "ai-search",
    name: "AI search",
    tab: "AI search",
    short:
      "Helping your business show up, accurately described, when people ask ChatGPT, Perplexity, Gemini or Google’s AI answers.",
    color: "lilac",
    icon: "sparkle",
    title: "Show up when people ((ask AI))",
    intro:
      "More buyers now ask AI assistants for recommendations. We work to make your business easier for those tools to find, understand and mention.",
    aside: "Nobody controls the answer. We can still improve the odds.",
    problem: {
      heading: "Buyers are asking a chatbot, not scrolling a results page",
      body: [
        "People ask ChatGPT, Perplexity, Gemini, Copilot or Google’s AI Overviews and AI Mode for advice, and those tools reply with a few names. If yours isn’t one of them, you may never know you were missed.",
        "These answers are built from what the tools can find and trust about you across the web. If your site is vague, your details are inconsistent or nobody else mentions you, you’re easy to leave out.",
      ],
      signs: [
        "You’ve never checked what AI tools say about your business.",
        "When you ask, they describe you wrongly or not at all.",
        "Your services and locations are listed inconsistently online.",
        "Competitors get named in answers and you don’t.",
      ],
    },
    included: [
      {
        title: "AI visibility check",
        body: "Asking the main AI tools the questions your buyers ask, and recording whether and how you appear.",
      },
      {
        title: "Clear entity information",
        body: "Making sure your name, services, locations and key facts are stated clearly and consistently across your site and listings.",
      },
      {
        title: "Structured data",
        body: "Adding schema markup so machines can read who you are, what you offer and where you operate.",
      },
      {
        title: "Quotable pages",
        body: "Writing pages with direct answers, clear definitions and specific details that AI tools can easily summarise and cite.",
      },
      {
        title: "Reviews and mentions elsewhere",
        body: "Encouraging reviews and earning mentions in directories, articles and communities that AI tools tend to draw on.",
      },
      {
        title: "Ongoing tracking",
        body: "Checking regularly how you show up across ChatGPT, Perplexity, Gemini, Copilot and Google’s AI features, and adjusting.",
      },
    ],
    notIncluded: [
      "Paid AI visibility tracking tools, which you subscribe to directly",
      "Guaranteed placement in any AI answer, which nobody can honestly offer",
      "Paid placements or ads inside AI tools, which come under paid ads",
    ],
    faqs: [
      {
        q: "Can you make ChatGPT recommend us?",
        a: "No one can promise that. AI tools decide their own answers, and those answers vary by question, user and day. What we can do is make accurate information about you easy to find, understand and trust, which improves your chances of being mentioned.",
      },
      {
        q: "How do we see where we stand today?",
        a: "Start with our free AI search check at /tools/ai-search-check. It gives you a quick snapshot of how visible and clearly described your business is. If you work with us, we go much deeper and track changes over time.",
      },
      {
        q: "Is this just SEO with a new name?",
        a: "Partly. Good SEO helps, because many AI tools draw on pages that rank well. AI search adds extra emphasis on consistent business details, structured data, quotable content and what others say about you.",
      },
      {
        q: "How does AI search work fit within the flat fee?",
        a: "It’s one of the 12 services included in the flat monthly fee. Much of the groundwork overlaps with SEO and content, so we plan them together. If AI visibility becomes a top priority, we shift more effort to it and agree what runs lighter.",
      },
    ],
    metaTitle: "AI search visibility: ChatGPT, Gemini and more | EchelonFox",
    metaDescription:
      "Help your business get found and accurately cited in ChatGPT, Perplexity, Gemini, Copilot and Google AI Overviews, with clear info, schema and tracking.",
  },
];

export const adChannels: Service[] = [
  {
    slug: "google-ads",
    name: "Google Ads",
    tab: "Google",
    short:
      "Search, Performance Max and YouTube campaigns set up with proper tracking and managed with a careful eye on spend.",
    color: "butter",
    icon: "search-ad",
    title: "Google Ads without ((the waste))",
    intro:
      "We build and manage Google Ads campaigns that reach people searching for what you do, and we keep a close watch on where the money goes.",
    aside: "We read the search terms report so you don’t have to.",
    parent: "paid-ads",
    problem: {
      heading: "Google will spend your budget whether it works or not",
      body: [
        "Google Ads can put you in front of people at the exact moment they’re looking. It can also quietly spend money on irrelevant searches, broad matches and placements nobody would choose.",
        "Default settings and automatic recommendations tend to favour more spending. Without someone checking, small accounts often pay for clicks that were never going to become customers.",
      ],
      signs: [
        "You’ve never looked at the search terms triggering your ads.",
        "Conversion tracking is missing, duplicated or counting the wrong things.",
        "Performance Max is running and nobody knows what it’s doing.",
        "Auto-applied recommendations are switched on.",
      ],
    },
    included: [
      {
        title: "Account audit",
        body: "A review of structure, settings, tracking and wasted spend before we change anything.",
      },
      {
        title: "Search campaigns",
        body: "Keyword research, tightly grouped ad groups, negative keywords and ads written for real searches.",
      },
      {
        title: "Performance Max",
        body: "Used where it suits your goals, with good asset groups, audience signals and close monitoring of what it reports.",
      },
      {
        title: "YouTube and Display",
        body: "Video and display campaigns for awareness or remarketing when there’s a clear reason to run them.",
      },
      {
        title: "Conversion tracking",
        body: "Setting up and checking tracking through Google Ads and analytics so bidding works from accurate data.",
      },
      {
        title: "Ongoing optimisation",
        body: "Regular search term reviews, bid and budget changes, ad tests and landing page recommendations.",
      },
    ],
    notIncluded: [
      "Ad spend, paid directly to Google from your account",
      "Producing original video footage for YouTube ads",
      "Third-party bidding or reporting tools",
    ],
    faqs: [
      {
        q: "Should we use Performance Max?",
        a: "Sometimes. It can work well with good conversion data and strong assets, but it gives you less control and visibility. We usually start with search campaigns and add Performance Max once tracking is solid and there’s enough data.",
      },
      {
        q: "What budget do we need for Google Ads?",
        a: "It depends on how competitive your keywords are and how many enquiries you need. We’ll research likely costs in your market and suggest a starting budget that’s enough to learn from. You stay in control of the ceiling.",
      },
      {
        q: "Is Google Ads management extra on top of the flat fee?",
        a: "No. Managing Google Ads is covered by the one flat monthly fee as part of our paid ads work. Your ad spend is paid directly to Google. If your account grows large or complex, we’ll agree how much time it takes relative to other priorities.",
      },
      {
        q: "Can you take over an existing account?",
        a: "Yes. We’ll audit it first and keep what’s working, so you don’t lose history or momentum. Changes are made gradually to avoid unsettling campaigns that are performing.",
      },
    ],
    metaTitle: "Google Ads management: Search, PMax, YouTube | EchelonFox",
    metaDescription:
      "Google Search, Performance Max and YouTube campaigns built with accurate tracking and managed carefully, so your budget goes on searches that matter.",
  },
  {
    slug: "reddit-ads",
    name: "Reddit Ads",
    tab: "Reddit",
    short:
      "Ads placed in the communities where your buyers already talk, written to fit in rather than shout.",
    color: "rose",
    icon: "chat-bubbles",
    title: "Reddit ads that ((fit in))",
    intro:
      "We run Reddit campaigns that reach people through the communities and interests they care about, with ads that read like a useful post, not a billboard.",
    aside: "We read the comments first. They tell you everything.",
    parent: "paid-ads",
    problem: {
      heading: "Reddit users can spot a lazy ad from a mile off",
      body: [
        "Reddit is full of people asking for honest advice about tools, services and suppliers. That makes it a good place to be seen, if the ad respects the setting.",
        "Polished, salesy ads borrowed from other platforms tend to feel out of place there. Comments can turn sceptical fast, and the budget goes on clicks from people who weren’t convinced.",
      ],
      signs: [
        "Your buyers discuss your category in subreddits you’ve never read.",
        "You’ve reused Meta or LinkedIn ads on Reddit unchanged.",
        "Ad comments are left unread or unanswered.",
        "Nobody’s sure which communities to target.",
      ],
    },
    included: [
      {
        title: "Community research",
        body: "Finding the subreddits and conversations where your buyers gather, and learning how they talk about problems like yours.",
      },
      {
        title: "Targeting set-up",
        body: "Community, interest and keyword targeting chosen to reach relevant people without going too broad.",
      },
      {
        title: "Conversation-style creative",
        body: "Ads written in a plain, direct tone that suits Reddit, with honest headlines and clear offers.",
      },
      {
        title: "Comment monitoring",
        body: "Reading comment threads on your ads, flagging useful feedback and advising on whether and how to reply.",
      },
      {
        title: "Tracking and testing",
        body: "Setting up conversion tracking and testing different communities, messages and formats.",
      },
      {
        title: "Reporting",
        body: "Which communities and ads brought useful traffic, and what we’ve learned about your audience along the way.",
      },
    ],
    notIncluded: [
      "Ad spend, paid directly to Reddit",
      "Posting as fake users or any undisclosed promotion, which we won’t do",
      "Community management of your own subreddit",
    ],
    faqs: [
      {
        q: "Is Reddit right for B2B companies?",
        a: "It can be, especially for technical, software, finance or niche professional audiences who use Reddit for research. It’s less suited to some local services. We’ll check whether your buyers are active there before recommending it.",
      },
      {
        q: "Should we reply to comments on our ads?",
        a: "Often yes, when there’s a genuine question or useful point to answer. Replies should be honest and helpful, never defensive. We’ll suggest which threads to engage with and help draft responses.",
      },
      {
        q: "Is Reddit ads work included in the flat fee?",
        a: "Yes, it sits within our paid ads service, which is included in the one flat monthly fee. Ad spend is paid directly to Reddit. If you run several ad channels, we agree together which ones get most attention each month.",
      },
      {
        q: "How much budget does Reddit need?",
        a: "Enough to test a few communities and messages properly. We usually start modestly, see which audiences respond, then put more behind what’s working.",
      },
    ],
    metaTitle: "Reddit Ads management for B2B and SMBs | EchelonFox",
    metaDescription:
      "Reddit ad campaigns targeted by community and interest, written in a conversational style, with comment threads read closely and results tracked honestly.",
  },
  {
    slug: "chatgpt-ads",
    name: "ChatGPT ads",
    tab: "ChatGPT",
    short:
      "Careful, small-budget experiments with the newer ad format inside ChatGPT, where it’s available and makes sense.",
    color: "sage",
    icon: "robot",
    title: "ChatGPT ads, ((tested carefully))",
    intro:
      "OpenAI has been rolling out and testing ads inside ChatGPT in some markets. Where it’s open to your account and suits your business, we run considered experiments.",
    aside: "New trails get walked slowly. Small steps, notebook open.",
    parent: "paid-ads",
    problem: {
      heading: "A new ad channel, and plenty of guesswork about it",
      body: [
        "Lots of people now use ChatGPT to research purchases and compare options. Ads inside ChatGPT are a newer format, and OpenAI is still testing and changing how they work, where they appear and who can buy them.",
        "That means advice about them goes out of date quickly. Jumping in with a big budget is a gamble, but ignoring the channel entirely could mean missing an early chance to learn.",
      ],
      signs: [
        "You’re curious about ChatGPT ads but unsure they’re available to you.",
        "Your buyers use AI assistants to research suppliers.",
        "You want to test new channels without risking much budget.",
        "You’ve heard conflicting claims about how these ads work.",
      ],
    },
    included: [
      {
        title: "Availability check",
        body: "Confirming whether ChatGPT ads are open to your account and market, and what formats and targeting are currently offered.",
      },
      {
        title: "Fit assessment",
        body: "An honest view on whether the channel suits your offer and audience right now, or whether to wait.",
      },
      {
        title: "Experiment design",
        body: "A small, time-boxed test with a clear question, a capped budget and agreed measures of success.",
      },
      {
        title: "Ad copy",
        body: "Ads written to be clear and useful within a conversational setting, following the platform’s current policies.",
      },
      {
        title: "Tracking and review",
        body: "Measuring what the test produced with the tracking available, then deciding with you whether to continue, change or stop.",
      },
      {
        title: "Keeping up with changes",
        body: "Watching for updates to formats, targeting and availability, and telling you when something relevant changes.",
      },
    ],
    notIncluded: [
      "Ad spend, paid directly to the platform",
      "Access in markets or accounts where the format isn’t yet offered",
      "Large-scale budgets before a small test has shown promise",
    ],
    faqs: [
      {
        q: "Can every business advertise in ChatGPT?",
        a: "Not necessarily. Availability, formats and targeting are still changing, and access may depend on your market and account. We check what’s actually open to you before suggesting anything.",
      },
      {
        q: "Why only small experiments?",
        a: "Because it’s a newer channel with limited history to learn from. Small, well-defined tests let us find out whether it works for you without putting much budget at risk. If results justify it, we can scale up gradually.",
      },
      {
        q: "Is this different from showing up in ChatGPT’s normal answers?",
        a: "Yes. Ads are paid placements. Being mentioned in ChatGPT’s regular answers is earned, and we cover that under our AI search service. The two can work alongside each other.",
      },
      {
        q: "Is ChatGPT ads work included in the flat fee?",
        a: "Yes, it’s part of our paid ads service, included in the one flat monthly fee. Ad spend is paid directly to the platform. We only run it when we’ve agreed together that it’s a sensible priority for that month.",
      },
    ],
    metaTitle: "ChatGPT ads: careful tests and experiments | EchelonFox",
    metaDescription:
      "Considered, small-budget experiments with ads inside ChatGPT, run only where the format is available to your account and makes sense for your business.",
  },
];

export const allServices = [...services, ...adChannels];

export const getService = (slug: string) =>
  allServices.find((s) => s.slug === slug);
