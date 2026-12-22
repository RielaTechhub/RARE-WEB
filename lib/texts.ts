/** Every piece of page text and every site setting the team can change in /admin. */
export type TextField = { key: string; label: string; value: string; long?: boolean; hint?: string; options?: string[] };
export type TextGroup = { id: string; title: string; adminOnly?: boolean; fields: TextField[] };

export const textGroups: TextGroup[] = [
  {
    id: "settings",
    title: "Contact details and settings",
    adminOnly: true,
    fields: [
      { key: "contact.email", label: "Public email address", value: "" },
      { key: "contact.phone", label: "Public phone number", value: "" },
      { key: "contact.whatsapp", label: "WhatsApp number", value: "", hint: "With country code, for example +44 7700 900000" },
      { key: "contact.address", label: "Address or area served", value: "", long: true },
      { key: "contact.hours", label: "Hours when messages are answered", value: "" },
      { key: "social.facebook", label: "Facebook link", value: "" },
      { key: "social.instagram", label: "Instagram link", value: "" },
      { key: "social.x", label: "X link", value: "" },
      { key: "social.linkedin", label: "LinkedIn link", value: "" },
      { key: "social.youtube", label: "YouTube link", value: "" },
      { key: "social.tiktok", label: "TikTok link", value: "" },
      {
        key: "support.open", label: "Private support form", value: "closed", options: ["closed", "open"],
        hint: "Open this only once someone is named to answer requests and the privacy, safeguarding and referral procedures are approved.",
      },
      {
        key: "support.emergency", label: "Emergency wording", long: true,
        value: "Call your local emergency number now. 112 works in Nigeria, the UK and across the European Union. In the United States and Canada, call 911.",
      },
    ],
  },
  {
    id: "home",
    title: "Home page",
    fields: [
      { key: "home.title", label: "Main heading", value: "Support, learning and opportunity after rape, abuse and rejection" },
      {
        key: "home.intro", label: "Introduction", long: true,
        value: "R.A.R.E. Initiative raises awareness, helps people find the right support, and opens doors to education, skills and work. Whatever happened, it was not your fault.",
      },
      {
        key: "home.calls", label: "Items needed now (one per line)", long: true,
        value: "Sanitary pads\nToiletries\nFood\nClothing\nBooks\nSchool supplies\nBaby products",
      },
    ],
  },
  {
    id: "about",
    title: "About Us",
    fields: [
      {
        key: "about.story", label: "Our story", long: true,
        value: "R.A.R.E. stands for Rape, Abuse, Rejection Experience. The initiative was founded by Glory Chuks-Amacha to speak openly about experiences that are too often met with silence, and to connect the people who live through them with learning, support and opportunity.\n\nAwareness matters most when it leads somewhere. That is why our work runs from public education, through safe referral, to the training, welfare and career support that help people build what comes next.",
      },
      { key: "about.vision", label: "Vision", long: true, value: "Communities where people who have experienced rape, abuse or rejection are believed, supported and free to build the lives they choose." },
      { key: "about.mission", label: "Mission", long: true, value: "To raise awareness of sexual violence, abuse, rejection and exploitation; to connect people with appropriate support; and to open up education, skills and opportunity." },
      {
        key: "about.values", label: "Values (one per line, name then colon)", long: true,
        value: "Dignity: People are more than what happened to them, and we treat them that way.\nConfidentiality: We ask for as little as possible and protect what we are told.\nSafety: We think about safety before publicity, every time.\nInclusion: Support never depends on faith, background or ability to pay.\nHonesty: We are clear about what we can do, what we cannot, and how gifts are used.",
      },
      {
        key: "about.serves", label: "Who we serve", long: true,
        value: "People who have experienced rape, sexual violence, abuse, exploitation or rejection\nWomen and young people looking for skills, education or work\nParents, guardians, teachers and friends who want to help someone well\nSchools and communities that want to prevent harm\nIndividuals and families in need of essential items",
      },
    ],
  },
  {
    id: "help",
    title: "Get Help",
    fields: [
      { key: "help.intro", label: "Introduction", long: true, value: "You decide what to share and what happens next. You do not need proof, and you do not need to be certain what to call it." },
      {
        key: "help.referral", label: "What we can and cannot do", long: true,
        value: "R.A.R.E. can listen to what kind of help you want, explain the options and refer you to qualified organisations. We are not a medical, counselling or legal service, and we cannot respond to emergencies.",
      },
    ],
  },
  {
    id: "intros",
    title: "Other page introductions",
    fields: [
      { key: "learn.intro", label: "Learn & Resources", long: true, value: "Plain-language guides on consent, relationships, safety and recovery. Read them for yourself, or to help someone you care about." },
      { key: "programmes.intro", label: "Our Programmes", long: true, value: "Our work covers awareness, education, skills, welfare and wellbeing. Choose a programme to see what it involves and register your interest." },
      { key: "volunteer.intro", label: "Volunteer", long: true, value: "Give time or professional skill. Every role starts with a conversation, a review and clear safeguarding expectations." },
      { key: "partner.intro", label: "Partner With Us", long: true, value: "Businesses, institutions and professionals can offer training, services, placements, venues or funding. Tell us what you have in mind." },
      { key: "donate.intro", label: "Donate", long: true, value: "Give money, essential items or sponsorship. Tell us what you would like to give and we will reply with the next step." },
      {
        key: "donate.details", label: "How to pay (bank details or payment link)", long: true, value: "",
        hint: "Leave blank until the official account is confirmed. While it is blank, the page asks donors to send an enquiry.",
      },
      { key: "events.intro", label: "Events & Updates", long: true, value: "Workshops, awareness events, training sessions and news from R.A.R.E." },
      { key: "impact.intro", label: "Our Impact", long: true, value: "We publish figures only once they have been checked, and stories only with informed consent and a safety review." },
      { key: "contact.intro", label: "Contact", long: true, value: "For questions, media requests and institutional enquiries. If you are looking for support, please use Get Help instead." },
    ],
  },
  {
    id: "policies",
    title: "Privacy and safeguarding",
    fields: [
      {
        key: "privacy.body", label: "Privacy notice", long: true,
        value: `## What we collect
We collect only what you enter in a form on this website. We ask for the details needed to reply to you or arrange what you asked for. Please do not include an account of abuse in any form.

## How we use it
We use your details to respond to your enquiry, and for nothing else unless you agree. We do not sell personal information or add enquiries to a mailing list.

## Who can see it
Enquiries are kept in a private, password-protected area. Support requests are separate from every other form, and only team members given that specific responsibility can open them. If a referral would help, we ask you before sharing your details, unless someone is at serious risk of harm.

## How long we keep it
We keep enquiries only for as long as they are needed, then delete them. You can ask us to show, correct or delete what we hold about you at any time through the [contact page](/contact).

## On this website
We do not use advertising or tracking cookies. The only cookie we set keeps our own team signed in. The site uses secure connections. To stop repeated misuse of forms, we keep a scrambled code based on your internet address for up to one hour.

## Your own device
Your browser may keep a record of pages you visit. If someone else uses your device, consider private browsing or clearing your history. The Leave this site button takes you away quickly, but it does not clear your history.`,
      },
      {
        key: "safeguarding.body", label: "Safeguarding statement", long: true,
        value: `## Our commitment
Everyone who comes into contact with R.A.R.E. has the right to be safe, whether they are seeking support, attending an event or giving their time.

## Children and young people
If you are under 18, you can talk to an adult you trust, such as a parent, teacher, relative or health worker, or contact a children's helpline. If a child tells us they are being harmed, we follow safeguarding steps and may need to involve people whose job is to protect them. We will explain this as clearly as we can.

## Volunteers and professionals
Volunteers and professionals are reviewed before they take on a role. They agree to respect confidentiality, keep professional boundaries, avoid private contact with children, and report any concern promptly.

## Stories and photographs
We publish personal stories and photographs only with informed consent and after a safety review. Consent can be withdrawn later, and we will remove the material from this website.

## Raising a concern
If you are worried about the conduct of anyone connected with R.A.R.E., tell us through the [contact page](/contact) and choose "Safeguarding concern". If someone is in immediate danger, contact emergency services first.`,
      },
    ],
  },
];

export const defaultTexts: Record<string, string> = Object.fromEntries(
  textGroups.flatMap((g) => g.fields.map((f) => [f.key, f.value])),
);
