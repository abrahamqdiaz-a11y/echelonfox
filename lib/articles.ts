import type { Article, ArticleCategory } from "./content-types";

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  "lead-generation": "Lead generation",
  email: "Email",
  copywriting: "Copywriting",
  sales: "Sales",
  ai: "AI",
};

export const articles: Article[] = [
  {
    slug: "draft-with-ai",
    title: "Using AI to draft without sounding like AI",
    category: "ai",
    excerpt:
      "AI can get you to a first draft fast. Here’s how to brief it well, then edit the result until it sounds like a person who knows your customers.",
    date: "2026-12-08",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Most small teams now use an AI tool to get a first draft down. That’s fine. A blank page is a miserable place to start, and a rough draft you can push against is worth having. The trouble starts when the draft goes out more or less as it came. Readers have learned the tells. They skim, they shrug, and they move on.",
      },
      {
        type: "p",
        text: "The goal isn’t to hide that you used a tool. It’s to make sure the finished piece says something only you could say, in a voice your customers would recognise. Here’s how we approach it.",
      },
      { type: "h2", text: "Brief it like a new starter" },
      {
        type: "p",
        text: "A vague prompt gets a vague draft. If you type “write a blog post about boiler servicing”, you’ll get the average of every boiler servicing post ever written. Which is to say, nothing anyone needs.",
      },
      {
        type: "p",
        text: "Instead, brief the tool the way you’d brief a capable new starter in their first week. Tell it who the reader is, what they’re worried about, what you want them to do next, and what you know that competitors don’t. Paste in your own notes, or a transcript of you explaining the topic out loud. The more of your raw thinking it has, the less it has to invent.",
      },
      {
        type: "list",
        items: [
          "Who is reading, and what problem brought them here",
          "The one point the piece must make",
          "Two or three specifics from your own work: a process, a mistake you see often, a rule of thumb",
          "Words you use, and words you’d never use",
          "The action you want the reader to take at the end",
        ],
      },
      {
        type: "p",
        text: "Before you paste anything in, check what your tool does with the information you give it, and what your own policy says. Client details and anything confidential shouldn’t go in unless you’re sure it’s allowed.",
      },
      { type: "h2", text: "Treat the draft as clay, not copy" },
      {
        type: "p",
        text: "Once you have a draft, resist the urge to tidy it line by line. Read it through once and ask a blunt question: is the shape right? Often the structure is sensible but the content is generic. Sometimes it’s the other way round. Fix the big things first.",
      },
      {
        type: "p",
        text: "Then rewrite the opening yourself. The first few lines carry most of the weight, and they’re where machine drafts are weakest. They tend to warm up slowly, restate the title, or open with a sweeping claim about the world. Start with something specific instead: a question a customer asked last week, a mistake you see every month, a line from your own price list.",
      },
      {
        type: "note",
        text: "I delete the first paragraph of every AI draft on principle. It’s nearly always throat-clearing.",
      },
      { type: "h2", text: "The human review checklist" },
      {
        type: "p",
        text: "We run every AI-assisted draft through the same short checklist before it goes anywhere. It takes ten minutes and catches most of the problems.",
      },
      {
        type: "list",
        items: [
          "Facts: is every claim true, and could you show where it came from? Delete anything you can’t check.",
          "Specifics: is there at least one detail that only your business would know?",
          "Voice: read it aloud. Would you say this to a customer across a table?",
          "Filler: cut stock phrases, strings of three adjectives and sentences that sound grand but say nothing.",
          "Hedging: remove the “it’s important to note” and “it’s worth considering” padding.",
          "Structure: are there tidy lists where a paragraph would read better, or the other way round?",
          "Ending: does it finish with a clear next step, rather than a summary of what they just read?",
          "Ownership: is a named person happy to put their name to it?",
        ],
      },
      {
        type: "p",
        text: "That last point matters more than it looks. If nobody on the team would sign it, it isn’t ready.",
      },
      { type: "h2", text: "Small habits that keep your voice" },
      {
        type: "p",
        text: "Keep a short style sheet: ten or so lines covering how you spell product names, whether you say “we” or the company name, words you love and words you’ve banned. Paste it into every brief. Over time the drafts drift closer to how you actually sound.",
      },
      {
        type: "p",
        text: "Save good examples too. When a piece lands well with customers, keep it in a folder and feed it in as a reference next time. A tool copies whatever you show it, so show it your best work.",
      },
      {
        type: "p",
        text: "Finally, give your editing time a proper slot in the diary. The draft might take two minutes. The edit should still take twenty. That’s where the value is, and it’s the part readers actually notice.",
      },
    ],
  },
  {
    slug: "pipeline-review",
    title: "Running a weekly pipeline review in 30 minutes",
    category: "sales",
    excerpt:
      "A pipeline review should leave everyone clearer about what to do next, not wearier. Here’s a 30-minute agenda for small sales teams that actually sticks.",
    date: "2026-11-24",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Pipeline reviews have a reputation. Too long, too many slides, and somehow everyone leaves less sure of what to do on Monday. For a small team, that’s a lot of expensive people in one room achieving very little.",
      },
      {
        type: "p",
        text: "A good review does three jobs. It shows whether you’re on course for your number, it flags deals that need help, and it gives each person a short list of next actions. You can do all three in half an hour if you prepare and keep to the clock.",
      },
      { type: "h2", text: "Before the meeting" },
      {
        type: "p",
        text: "The review only works if the CRM is up to date before anyone sits down. Make that the rule: each person updates their deals by the end of the previous day. Stage, value, expected close date and the next step, with a date against it.",
      },
      {
        type: "p",
        text: "If a deal has no next step, it isn’t really a deal yet. It’s a hope. That’s fine, but label it honestly.",
      },
      {
        type: "p",
        text: "Whoever runs the meeting should then spend ten minutes pulling a simple view: deals expected to close this month and next, anything that’s moved stage since last week, and anything that hasn’t been touched in fourteen days or more.",
      },
      { type: "h2", text: "The 30-minute agenda" },
      {
        type: "list",
        items: [
          "Minutes 0–5, the number: where are we against target for the month and quarter? No discussion yet, just the picture.",
          "Minutes 5–15, deals closing soon: go through each one expected to close in the next 30 days. One question per deal: what has to happen next, and who’s doing it?",
          "Minutes 15–22, stuck deals: anything untouched for two weeks. Decide whether to revive it, park it or close it as lost.",
          "Minutes 22–27, new arrivals: a quick look at deals added this week. Are they a good fit, and is the value realistic?",
          "Minutes 27–30, actions: each person reads back their commitments for the week.",
        ],
      },
      {
        type: "note",
        text: "Use a kitchen timer. Seriously. Nobody argues with a ticking egg.",
      },
      { type: "h2", text: "Questions that keep it honest" },
      {
        type: "p",
        text: "The danger in any review is that it turns into a storytelling session. Everyone describes their deals in the most hopeful light, and the forecast floats away from reality. A few plain questions keep things grounded.",
      },
      {
        type: "list",
        items: [
          "When did we last speak to them, and who got in touch first?",
          "Who else has to say yes, and have we met them?",
          "What do they lose if they do nothing?",
          "Is the close date based on something they said, or something we hope?",
        ],
      },
      {
        type: "p",
        text: "Ask these with curiosity, not suspicion. The point is to help the deal, not to catch anyone out. If someone doesn’t know the answer, finding out becomes their next action.",
      },
      { type: "h2", text: "Keep it from drifting" },
      {
        type: "p",
        text: "Deep dives into a single tricky deal are useful, but not here. If a deal needs twenty minutes of thought, book a separate call with the two or three people who can help. Write it down and move on.",
      },
      {
        type: "p",
        text: "Close stuck deals more readily than feels comfortable. A pipeline stuffed with old, hopeful deals looks healthy and isn’t. Marking something as lost isn’t failure. It’s housekeeping, and you can always reopen it if they come back.",
      },
      {
        type: "p",
        text: "Keep the format the same every week. Same day, same time, same order. Predictability is what makes the preparation stick, and it means nobody has to ask what the meeting is for.",
      },
      {
        type: "p",
        text: "Finally, review the review now and then. Once a month, ask the team whether the meeting is helping. If people are preparing for an hour to talk for five minutes, trim the prep. If the same deals come up every week with no change, change how you handle them. The meeting should earn its half hour.",
      },
    ],
  },
  {
    slug: "shy-case-studies",
    title: "Writing case studies when clients are shy about numbers",
    category: "copywriting",
    excerpt:
      "Plenty of happy clients won’t share revenue figures. You can still write a case study that persuades, by focusing on the problem, the work and the change.",
    date: "2026-11-10",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "You finish a project, the client is delighted, and you ask if you can write it up. They say yes, then add the line every marketer dreads: “but please don’t mention any numbers.” Or, worse: “please don’t mention our name.”",
      },
      {
        type: "p",
        text: "It feels like the story has lost its teeth. It hasn’t. Numbers are one kind of proof, and not always the most convincing one. Prospects reading a case study mostly want to know two things: have you solved a problem like mine before, and what was it like to work with you?",
      },
      { type: "h2", text: "Start with the problem, in their words" },
      {
        type: "p",
        text: "The strongest part of most case studies isn’t the result. It’s the opening, where a reader recognises their own situation. So spend most of your interview time there.",
      },
      {
        type: "p",
        text: "Ask the client what was going wrong before you arrived, what they’d already tried, and what finally made them pick up the phone. Listen for the specific, slightly awkward details: the spreadsheet nobody trusted, the website they were embarrassed to send people to, the Monday meeting that always overran.",
      },
      {
        type: "list",
        items: [
          "What was frustrating you before we started?",
          "What had you already tried, and why didn’t it work?",
          "What nearly stopped you from hiring anyone?",
          "What’s different about a normal week now?",
          "What would you tell someone in your old position?",
        ],
      },
      {
        type: "note",
        text: "That last question gets the best answers. People get generous when they’re giving advice.",
      },
      { type: "h2", text: "Swap figures for other kinds of proof" },
      {
        type: "p",
        text: "If hard numbers are off the table, look for other evidence that something changed. There’s usually plenty of it.",
      },
      {
        type: "list",
        items: [
          "Time: “the weekly report now takes an afternoon instead of two days”",
          "Behaviour: “the sales team now sends every enquiry straight to the new booking page”",
          "Confidence: “we finally send people the website link without apologising first”",
          "Process: a before and after of how one task gets done",
          "Relative change, if they’re happy with it: “roughly doubled” rather than an exact figure",
        ],
      },
      {
        type: "p",
        text: "Each of these is a result. Some are more persuasive than a percentage, because they describe something the reader can picture happening in their own business.",
      },
      {
        type: "p",
        text: "Always check the wording with the client before publishing, including the vague bits. “Roughly doubled” still says something they may not want said.",
      },
      { type: "h2", text: "When they won’t be named" },
      {
        type: "p",
        text: "An anonymous case study can still work if it’s specific everywhere else. Describe the business precisely enough that a reader can place it. “A family-run engineering firm with around 40 staff” is far better than “a manufacturing client”.",
      },
      {
        type: "p",
        text: "Keep the details of the work concrete, too. What did you actually do, in what order, and what was hard? Anonymous case studies that stay vague about the work read as if they were made up. Ones that show the messy middle read as if they weren’t.",
      },
      { type: "h2", text: "A simple shape to follow" },
      {
        type: "p",
        text: "We use the same structure for almost every case study. It keeps the writing quick and the reading easy.",
      },
      {
        type: "list",
        items: [
          "The situation: who they are and what was going wrong, in a paragraph",
          "The turning point: why they decided to act",
          "The work: three to five steps, including one thing that didn’t go to plan",
          "The change: what’s different now, using whatever proof they’re comfortable with",
          "A line from the client, approved by them, in their own words",
        ],
      },
      {
        type: "p",
        text: "Keep it under a page. Add a photo of the team if they’ll allow it. Then ask them to read it once more before it goes live. Shy clients often become much braver when they see themselves described well.",
      },
    ],
  },
  {
    slug: "tired-email-list",
    title: "Cleaning up a tired email list without hurting deliverability",
    category: "email",
    excerpt:
      "Years of sign-ups leave every list with dead weight. Here’s a careful way to re-engage, prune and tidy yours so your emails keep landing in inboxes.",
    date: "2026-10-27",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Every email list gets tired. People change jobs, abandon old addresses, or simply stop caring about the thing they signed up for three years ago. Keep sending to all of them and the damage builds quietly. Fewer clicks, more spam complaints, and eventually your emails start drifting out of the inbox for everyone, including the people who do want them.",
      },
      {
        type: "p",
        text: "The fix is a tidy-up. Done carefully, it improves results. Done in a rush, it can cause the very problems you’re trying to avoid.",
      },
      { type: "h2", text: "Find out who’s actually there" },
      {
        type: "p",
        text: "Start by splitting your list into rough groups based on recent activity. Most email platforms let you filter by last open or last click. Bear in mind that open tracking is unreliable these days, because some mail apps load images automatically. Clicks, replies and purchases are firmer signs of life.",
      },
      {
        type: "list",
        items: [
          "Active: clicked, replied or bought in the last six months",
          "Drifting: some activity in the last six to twelve months",
          "Quiet: nothing for over a year",
          "Never engaged: joined, then never clicked a thing",
        ],
      },
      {
        type: "p",
        text: "Pick time windows that suit how often you send. If you only email quarterly, a year of silence means less than it would for a weekly newsletter.",
      },
      { type: "h2", text: "Fix the obvious problems first" },
      {
        type: "p",
        text: "Before you send anything, remove the addresses that will definitely hurt you. Hard bounces should already be suppressed, but check. Shared addresses like info@ or admin@ that never engage are worth a look. Obviously fake sign-ups from an unprotected form can go straight away.",
      },
      {
        type: "p",
        text: "Also check where people came from. If part of the list was bought, scraped or imported without clear permission, that’s a bigger problem than engagement. Consent rules differ from country to country, so check what applies where you and your subscribers are, and take advice if you’re unsure.",
      },
      {
        type: "note",
        text: "If you can’t say how someone got on the list, that’s your answer. Let them go.",
      },
      { type: "h2", text: "Run a gentle re-engagement" },
      {
        type: "p",
        text: "Give the quiet groups a chance to say they’re still interested. Send a short series, two or three emails over a fortnight, to the drifting and quiet groups only. Keep your regular sends going to active subscribers as normal.",
      },
      {
        type: "list",
        items: [
          "Email one: a plain, friendly check-in. Here’s what we send now; is it still useful?",
          "Email two: your single most useful recent piece, with one clear link",
          "Email three: a polite goodbye. Click here to stay, otherwise we’ll stop emailing you.",
        ],
      },
      {
        type: "p",
        text: "Send to the quiet group in smaller batches rather than all at once, especially if they haven’t heard from you in a long while. A sudden burst of mail to old addresses is exactly the kind of thing mailbox providers notice.",
      },
      { type: "h2", text: "Prune, then keep it tidy" },
      {
        type: "p",
        text: "Anyone who doesn’t respond to the series gets suppressed. Suppressed, not deleted, so they don’t sneak back in through an old import. It will feel painful to watch the number shrink. A smaller list of people who read your emails is worth far more than a big one that doesn’t.",
      },
      {
        type: "p",
        text: "Then stop the list getting tired again. Set a reminder to repeat a lighter version of this every six months. Make unsubscribing easy and visible. Keep your sign-up forms honest about what people will get and how often.",
      },
      {
        type: "p",
        text: "And watch your platform’s complaint and bounce figures after every send, so you notice problems while they’re still small. A list is a bit like a garden: a little weeding often beats one exhausting weekend a year.",
      },
    ],
  },
  {
    slug: "cold-email-first-line",
    title: "Why cold emails fail in the first line, and a better first touch",
    category: "lead-generation",
    excerpt:
      "Most cold emails lose the reader before the second sentence. Here’s why opening lines fall flat, and a simple way to write a first touch worth answering.",
    date: "2026-10-13",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Think about how you read your own inbox. You see a name you don’t know, a subject line, and a sliver of preview text. In about a second you decide: open, ignore or delete. For a cold email, that sliver is usually the first line. If it doesn’t earn the next one, nothing else you wrote matters.",
      },
      {
        type: "p",
        text: "Most first lines fail for the same few reasons. The good news is they’re easy to spot and easy to fix.",
      },
      { type: "h2", text: "The usual suspects" },
      {
        type: "list",
        items: [
          "The self-introduction: “My name is Sam and I’m a business development manager at…” The reader doesn’t care yet.",
          "The fake familiarity: “Hope you’re well!” from a stranger reads as filler.",
          "The flattery: “I was really impressed by your website”, with nothing specific to back it up.",
          "The early pitch: “We help companies like yours grow” before you’ve shown you understand theirs.",
          "The template tell: a first name merged in with odd capitals, or a company name with “Limited” still stuck on the end.",
        ],
      },
      {
        type: "p",
        text: "All of these share one flaw. They’re about the sender. The reader’s question in that first second is simple: is this about me, and is it worth my time?",
      },
      { type: "h2", text: "Write about their world first" },
      {
        type: "p",
        text: "A better first line shows you’ve noticed something real about them, and connects it to a problem they probably have. It doesn’t need to be clever. It needs to be true and specific.",
      },
      {
        type: "p",
        text: "Say you sell bookkeeping software to independent veterinary practices, and you’re writing to a practice that has just opened a second branch. A weak opening: “I hope this finds you well. We’re a leading provider of practice finance tools.” A stronger one: “Saw you’ve opened a second branch. Running two sites usually means two sets of takings to reconcile every Friday.”",
      },
      {
        type: "p",
        text: "The second version is about them, it’s based on something public, and it names a problem without pitching yet. The reader can think “yes, that’s annoying” before they’ve decided whether to read on. That’s enough to earn the next line.",
      },
      {
        type: "note",
        text: "If your opener could be sent to anyone, it’ll be read by no one.",
      },
      { type: "h2", text: "A simple shape for the first touch" },
      {
        type: "p",
        text: "Keep the whole email short enough to read on a phone without scrolling. Four parts usually do it.",
      },
      {
        type: "list",
        items: [
          "The observation: one specific, true thing about them",
          "The problem: what that usually leads to, in plain words",
          "The offer: one sentence on how you help, with no adjectives",
          "The ask: a small, easy question, not a request for an hour of their time",
        ],
      },
      {
        type: "p",
        text: "For the ask, try something they can answer in a word or two. “Is reconciling the two sites a headache, or have you got it sorted?” is far easier to reply to than “Do you have 30 minutes next week?”",
      },
      { type: "h2", text: "Research without losing an afternoon" },
      {
        type: "p",
        text: "Specific openers take research, and research can eat your day. Set a limit of three to five minutes per contact. Check their website’s news page, their recent social posts, job adverts and any local press. You’re looking for one fact, not a biography.",
      },
      {
        type: "p",
        text: "If you can’t find anything specific in five minutes, write about a problem common to their type of business, and be honest that it’s general: “Most practices we speak to find…” is fine. It’s still about them.",
      },
      {
        type: "p",
        text: "Before you start any cold outreach, check the rules on unsolicited email where you and your prospects are based. They vary, sometimes between business and personal addresses too. Always include a clear way to opt out, and honour it promptly.",
      },
      {
        type: "p",
        text: "Finally, test. Write two openers for the same list, send each to half, and see which gets more replies. Not opens: replies. That’s the number that tells you whether the first line did its job.",
      },
    ],
  },
  {
    slug: "first-ai-policy",
    title: "A sensible first AI policy for a small team",
    category: "ai",
    excerpt:
      "Your team is probably already using AI tools. A one-page policy keeps client data safe and quality high without banning the useful bits. Here’s what to include.",
    date: "2026-10-01",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "If you run a small team, some of your people are probably already using AI tools. They might be drafting emails, summarising meeting notes or tidying spreadsheets. Some will have asked first. Most won’t have, because nobody told them they needed to.",
      },
      {
        type: "p",
        text: "That’s not a crisis, but it is a reason to write something down. A short, clear policy protects your clients’ information, keeps quality up, and gives people permission to use the tools openly instead of quietly.",
      },
      {
        type: "p",
        text: "Here’s a sensible starting point. It isn’t legal advice. Data protection rules vary by country and sector, so check what applies to you, and get professional advice if you handle sensitive information.",
      },
      { type: "h2", text: "Keep it to one page" },
      {
        type: "p",
        text: "A first policy should be short enough that everyone actually reads it. If it runs to ten pages, people will skim it once and forget it. Aim for one side of A4, written in plain words, with a date and a named owner.",
      },
      {
        type: "p",
        text: "You can always add detail later. The first version just needs to answer the questions people are already asking.",
      },
      { type: "h2", text: "What to cover" },
      {
        type: "list",
        items: [
          "Which tools are approved: name them, and say which kind of account to use, such as a business plan rather than a personal one",
          "What must never go in: client personal data, passwords, financial details, anything under a confidentiality agreement",
          "What’s fine to put in: public information, your own drafts, anonymised examples",
          "Who checks the output: a person reviews anything that goes to a client or the public",
          "How you’ll be open about it: when and how you tell clients that AI helped",
          "Who to ask: one named person for questions and new tool requests",
        ],
      },
      {
        type: "p",
        text: "For the “never goes in” list, be specific. “Sensitive data” is too vague. “Customer names, addresses, phone numbers, account numbers and health information” is something people can actually follow.",
      },
      {
        type: "note",
        text: "Name a real person as the go-to. “Ask IT” means nobody asks.",
      },
      { type: "h2", text: "Check the tools before you approve them" },
      {
        type: "p",
        text: "Before you add a tool to the approved list, spend half an hour with its terms and settings. You’re looking for answers to a few plain questions.",
      },
      {
        type: "list",
        items: [
          "Does the provider use what you type to train its models, and can you switch that off?",
          "Where is your data stored, and for how long?",
          "Can you manage accounts centrally, so you can remove access when someone leaves?",
          "Is there a business plan with clearer terms than the free version?",
        ],
      },
      {
        type: "p",
        text: "If you can’t find clear answers, don’t approve it yet. That’s a perfectly good outcome, and you can revisit it when the provider updates its terms.",
      },
      { type: "h2", text: "Roll it out kindly" },
      {
        type: "p",
        text: "Introduce the policy in a team meeting, not a cold email. Explain the why: it’s about protecting clients and doing good work, not catching anyone out. Make it clear that past use isn’t a disciplinary matter, as long as people follow the policy from now on. You’ll learn far more about how tools are really being used if people feel safe telling you.",
      },
      {
        type: "p",
        text: "Ask everyone to share one way they already use AI that saves them time. You’ll likely find a few good ideas worth spreading, and one or two habits worth stopping.",
      },
      {
        type: "p",
        text: "Then set a review date. Three months is about right for a first policy. Tools change quickly, and so will your team’s needs. Treat the policy as a living page rather than a stone tablet, and update it whenever something new comes up.",
      },
    ],
  },
  {
    slug: "quote-follow-up",
    title: "A follow-up rhythm for quotes that go quiet",
    category: "sales",
    excerpt:
      "You sent the quote and heard nothing. Here’s a calm, four-touch follow-up rhythm that gets answers, including the polite no you actually need to hear.",
    date: "2026-09-24",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "You visit, you measure, you listen. You write a careful quote and send it off. Then nothing. A week goes by, then two. You don’t want to be pushy, so you wait. And while you wait, the customer goes with someone who simply followed up.",
      },
      {
        type: "p",
        text: "Silence after a quote rarely means no. Usually it means busy, unsure, or waiting on someone else. A steady follow-up rhythm helps them decide, and it gets you an answer either way. Here’s the one we suggest.",
      },
      { type: "h2", text: "Set expectations when you send it" },
      {
        type: "p",
        text: "The best follow-up starts before the quote goes out. When you send it, say what happens next. Something like: “I’ll give you a ring on Thursday to see if you’ve got any questions.” Now the call is expected, not an intrusion.",
      },
      {
        type: "p",
        text: "It also helps to ask, while you’re still talking, when they’re hoping to decide and who else is involved. If their partner or finance director needs to see it, you’ll know why it goes quiet, and you can offer to help explain it.",
      },
      { type: "h2", text: "The four-touch rhythm" },
      {
        type: "p",
        text: "Here’s a rhythm that suits most everyday quotes. Stretch the gaps for bigger, slower decisions, and shorten them for urgent jobs.",
      },
      {
        type: "list",
        items: [
          "Day 2: a short check that it arrived. “Just making sure the quote reached you and opened properly. Happy to talk it through.”",
          "Day 5: something useful. Answer a question they’re likely to have, or share a photo of a similar finished job.",
          "Day 10: a phone call. Ask if anything in the quote needs changing, or if the timing isn’t right.",
          "Day 20: the polite close. “I’ll assume now isn’t the time and stop chasing. If things change, just reply and I’ll pick it straight back up.”",
        ],
      },
      {
        type: "note",
        text: "The ‘I’ll stop chasing’ email often gets the reply. People hate leaving things unfinished.",
      },
      { type: "h2", text: "What to say, and what not to" },
      {
        type: "p",
        text: "Each follow-up should give them a reason to reply other than guilt. Avoid a bare “just checking in”. It asks them to do the work of remembering why you’re there.",
      },
      {
        type: "p",
        text: "Better follow-ups do at least one of these:",
      },
      {
        type: "list",
        items: [
          "Answer a likely question before they ask it",
          "Offer a smaller option if price might be the snag",
          "Mention real timing, such as your diary filling up, but only if it’s true",
          "Give them an easy way to say no",
        ],
      },
      {
        type: "p",
        text: "That last one matters. A clear no is far more useful than months of silence. It frees you to focus on people who are ready, and it often comes with a reason you can learn from.",
      },
      { type: "h2", text: "Keep track without a fancy system" },
      {
        type: "p",
        text: "You don’t need expensive software to do this. A shared spreadsheet with the customer, quote value, date sent and next follow-up date will do. Sort it by next follow-up each morning and work down the list.",
      },
      {
        type: "p",
        text: "If you do use a CRM, set a task for each touch as soon as the quote goes out, so nothing depends on memory. Either way, record the outcome: won, lost, and the reason if you got one.",
      },
      {
        type: "p",
        text: "After a few months, look back. Which quotes went quiet most often? Bigger jobs, a particular service, or ones sent without a site visit? Patterns there tell you where to change the quote itself, not just the follow-up. Sometimes the fix is a clearer price breakdown, sometimes a faster turnaround, and sometimes simply a friendlier covering note.",
      },
    ],
  },
  {
    slug: "homepage-headline",
    title: "How to rewrite your homepage headline, with before and after examples",
    category: "copywriting",
    excerpt:
      "Your homepage headline has seconds to explain what you do. Using a made-up plumbing firm, we walk through four rewrites, from vague to clear and specific.",
    date: "2026-09-17",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Your homepage headline has one job. Someone lands on your site, often from a search or a link, and within a few seconds they need to know whether they’re in the right place. If the headline doesn’t tell them, plenty will leave before scrolling.",
      },
      {
        type: "p",
        text: "Most small business headlines are either too vague or too clever. Let’s fix one together. For this example we’ve invented a business: Fernwick Plumbing, a fictional five-person team in the made-up market town of Fernwick. They do emergency call-outs, boiler servicing and bathroom fitting.",
      },
      {
        type: "p",
        text: "Here’s the kind of starting point you’ll find on countless trade websites: “Quality solutions for all your plumbing needs”. It’s polite, it’s safe, and it’s been sitting on their homepage unchanged for years.",
      },
      {
        type: "p",
        text: "Nothing in it is wrong. That’s the problem. It could sit on any plumber’s site anywhere in the world. Everyone claims “quality”, “solutions” means nothing in particular, and “all your needs” tells the reader you haven’t decided what you’re best at.",
      },
      { type: "h2", text: "Four questions to answer first" },
      {
        type: "p",
        text: "Before rewriting, answer these on paper. The headline comes out of the answers.",
      },
      {
        type: "list",
        items: [
          "Who lands on this page, and what are they worried about right now?",
          "What do we do that they most need from us?",
          "Where do we do it?",
          "What makes choosing us feel safe?",
        ],
      },
      {
        type: "p",
        text: "For Fernwick Plumbing, the honest answers might be: homeowners with a leak or a broken boiler; fast, tidy repairs; within about fifteen miles of town; and they always agree a fixed price before starting work.",
      },
      { type: "h2", text: "Rewrites, round by round" },
      {
        type: "p",
        text: "Now try a few versions. Write more than you need. The first one is rarely the keeper.",
      },
      {
        type: "list",
        items: [
          "Attempt one: “Friendly plumbers in Fernwick and nearby villages”. Clearer, and local, but still a bit generic.",
          "Attempt two: “Leak or broken boiler? We can be there today”. Speaks straight to the urgent visitor, but leaves out the bathroom customers.",
          "Attempt three: “Local plumbers who fix it fast and tell you the price first”. Names the worry about surprise bills.",
          "Attempt four: “Plumbing repairs and boiler servicing around Fernwick, with a fixed price before we start”. Specific, local and reassuring.",
        ],
      },
      {
        type: "note",
        text: "Read each one aloud to someone outside your business. Watch their face, not their words.",
      },
      {
        type: "p",
        text: "There’s no single right answer. Attempt two suits a site that gets mostly emergency visitors. Attempt four suits one that wants more planned work. Choose based on who you most want to hear from.",
      },
      { type: "h2", text: "Support the headline underneath" },
      {
        type: "p",
        text: "A headline doesn’t have to do everything alone. Use the line beneath it, the subheading, to fill in what it left out. Under attempt two, Fernwick Plumbing could add: “Emergency call-outs, boiler servicing and bathroom fitting across Fernwick and the surrounding villages. Fixed prices, tidy work.”",
      },
      {
        type: "p",
        text: "Then add one clear button. “Book a visit” or “Call us now” beats “Learn more”, because it tells people exactly what happens when they click.",
      },
      { type: "h2", text: "Test it with real people" },
      {
        type: "p",
        text: "Once you have a favourite, try a quick test. Show the top of the page to five people who don’t know the business, for five seconds, then hide it. Ask them what the company does and where. If most can answer, you’re there. If not, keep going.",
      },
      {
        type: "p",
        text: "And keep a copy of the old version, along with the date you changed it. If enquiries shift after the change, you’ll want something to compare against. A headline is never really finished, just good enough for now.",
      },
    ],
  },
  {
    slug: "welcome-sequence",
    title: "A five-email welcome sequence for new subscribers",
    category: "email",
    excerpt:
      "New subscribers are paying more attention now than they ever will again. Here’s a five-email welcome sequence to say hello, be useful and invite a first step.",
    date: "2026-09-09",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "The moment someone joins your email list is the moment they’re most interested in you. They’ve just raised their hand. Yet many businesses reply with a single automated “thanks for subscribing” and then nothing until the next monthly newsletter, by which time the new subscriber has half forgotten who you are.",
      },
      {
        type: "p",
        text: "A short welcome sequence fixes that. Five emails, spread over a couple of weeks, that introduce you properly, deliver something useful, and invite a first small step. Set it up once and it works for every new subscriber from then on.",
      },
      { type: "h2", text: "Before you write anything" },
      {
        type: "p",
        text: "Decide what you want a new subscriber to do by the end of the sequence. Book a call, make a first purchase, reply with a question, try a free tool. Pick one. Every email should nudge gently in that direction without shoving.",
      },
      {
        type: "p",
        text: "Also check the basics. Your sign-up form should say clearly what people are signing up for, and you should have the right consent for the emails you plan to send. The rules differ by country, so check what applies where your subscribers are.",
      },
      { type: "h2", text: "The five emails" },
      {
        type: "list",
        items: [
          "Email 1, straight away: the welcome. Thank them, deliver anything you promised on the sign-up form, and set expectations about what you’ll send and how often.",
          "Email 2, day 2: your story. Who you are, why you do this, and who you help best. Keep it short and human. A photo of the team helps.",
          "Email 3, day 5: your most useful thing. A guide, a checklist or a how-to that solves a real problem. No pitch, just help.",
          "Email 4, day 9: proof and a question. Show what working with you looks like, perhaps a typical project described step by step. End by asking what they’re working on.",
          "Email 5, day 14: the invitation. Make your offer clearly, explain the first step, and make it easy to take.",
        ],
      },
      {
        type: "note",
        text: "Email four’s question gets lovely replies. Answer every one personally. That’s where relationships start.",
      },
      { type: "h2", text: "Writing tips that keep people reading" },
      {
        type: "p",
        text: "Write like a person, not a brochure. Put a real name in the sender field alongside the company if you can. Keep paragraphs short. Use one main link per email so there’s no doubt what to click.",
      },
      {
        type: "p",
        text: "Subject lines should be plain and specific. “Your checklist is inside” beats “Welcome to the family!” nearly every time. If you wouldn’t open it yourself, rewrite it.",
      },
      {
        type: "p",
        text: "Ask for replies, and mean it. A reply tells you what your subscribers actually care about, which is gold dust when you’re planning future emails. It also turns a broadcast into a conversation, which is the whole point.",
      },
      { type: "h2", text: "After the sequence ends" },
      {
        type: "p",
        text: "Once the five emails are done, move subscribers onto your regular newsletter. Make the hand-over explicit in the last email: “From now on, you’ll hear from us every other Tuesday with…” That way the regular emails feel expected, not random.",
      },
      {
        type: "p",
        text: "Then check how the sequence is doing every month or two. Look at clicks on each email, replies, and how many people take the step you asked for in email five. If one email has far fewer clicks than the others, rewrite that one first. Small changes, one at a time, will show you what works.",
      },
      {
        type: "p",
        text: "Finally, reread the whole thing every six months. Offers change, people join and leave the team, and that shiny new guide from last spring may now be out of date. A welcome sequence is the first impression for every new subscriber, so it’s worth keeping fresh.",
      },
    ],
  },
  {
    slug: "target-account-list",
    title: "Building a target account list you’d actually call",
    category: "lead-generation",
    excerpt:
      "A long list of logos isn’t a sales plan. Here’s how to build a short, researched list of target accounts your team will be glad to pick up the phone to.",
    date: "2026-09-02",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Ask most small businesses for their target account list and you’ll get one of two things. Either a vague description (“mid-sized companies in the South East”) or a spreadsheet of several thousand rows bought from a data provider, untouched since the day it arrived.",
      },
      {
        type: "p",
        text: "Neither gets anyone on the phone. A useful list is short, specific and researched enough that the person making the call feels prepared rather than nervous. Here’s how to build one.",
      },
      { type: "h2", text: "Start with your best customers" },
      {
        type: "p",
        text: "Before you look outward, look at who you already serve well. List your ten favourite customers: the ones who pay on time, value what you do, and are pleasant to work with. Then look for patterns.",
      },
      {
        type: "list",
        items: [
          "What industry are they in, and how big are they?",
          "Where are they based?",
          "Who first got in touch, and what was their job title?",
          "What was happening in their business when they hired you?",
        ],
      },
      {
        type: "p",
        text: "That last question is often the most useful. Perhaps several of your best customers came to you just after opening a new site, hiring their first marketing person, or changing hands. Those moments are triggers, and you can look for them in other companies.",
      },
      { type: "h2", text: "Write a one-paragraph profile" },
      {
        type: "p",
        text: "Turn the patterns into a short description of your ideal account. Say you run a small IT support firm. Your profile might read: “Professional services firms with 20 to 80 staff, within an hour of our office, with no in-house IT person, usually growing or moving premises.”",
      },
      {
        type: "p",
        text: "Be strict. A tight profile means fewer companies on the list, but far better conversations when you call.",
      },
      {
        type: "note",
        text: "If everyone fits your profile, nobody does. Narrow it until it feels slightly uncomfortable.",
      },
      { type: "h2", text: "Build the list by hand, at first" },
      {
        type: "p",
        text: "For your first list, aim for 50 to 100 companies, not thousands. Use free and public sources: business directories, trade association member lists, local news, LinkedIn, job adverts, and the client lists your partners publish.",
      },
      {
        type: "p",
        text: "For each company, record a few columns in a simple spreadsheet:",
      },
      {
        type: "list",
        items: [
          "Company name and website",
          "Why they fit, in one line",
          "Any trigger you spotted, with the date",
          "The likely decision-maker and their role",
          "A reason to call now, if you have one",
        ],
      },
      {
        type: "p",
        text: "The “why they fit” column is the important one. If you can’t fill it in, the company probably doesn’t belong on the list.",
      },
      { type: "h2", text: "Score, sort and start" },
      {
        type: "p",
        text: "Give each account a quick score out of three: strong fit, decent fit, maybe. Sort so the strong fits with a recent trigger sit at the top. Those are your first calls this week. The maybes can wait until you’ve learned something from the first batch of conversations.",
      },
      {
        type: "p",
        text: "When you do get in touch, use what you’ve gathered. Mention the trigger, link it to a problem you solve, and ask a simple question. You’re not cold calling a stranger any more. You’re calling someone you understand a little.",
      },
      {
        type: "p",
        text: "If you’re storing contact details and using them for outreach, check the data protection and marketing rules where you and your prospects are based, and note where each detail came from.",
      },
      {
        type: "p",
        text: "Finally, keep the list alive. Update it weekly with notes from each conversation. Remove companies that clearly aren’t a fit. Add new ones as you spot triggers. After a few months you’ll have something far more valuable than a bought list: one your team trusts, and actually calls.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
