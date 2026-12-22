/** Starter content. It is copied into the database once, at /admin/setup, and edited there afterwards. */
type Seed = { type: string; slug: string; data: Record<string, string> };

const article = (slug: string, title: string, topic: string, audience: string, summary: string, body: string, reflection = "", quiz = ""): Seed => ({
  type: "article", slug, data: { title, topic, audience, summary, body, reflection, quiz },
});
const programme = (slug: string, title: string, summary: string, body: string): Seed => ({
  type: "programme", slug, data: { title, summary, body, label: "" },
});

export const seedItems: Seed[] = [
  article(
    "understanding-consent", "What consent means", "Consent", "Everyone",
    "Consent is a clear, free and informed yes. It can be withdrawn at any time, and silence is not consent.",
    `Consent means that everyone involved has freely agreed to what is happening. It applies to any kind of touch or sexual activity, and to sharing images.

## What consent looks like
- **Free.** Nobody is pressured, threatened, tricked or made to feel they owe something.
- **Informed.** Each person knows what they are agreeing to.
- **Specific.** A yes to one thing is not a yes to everything.
- **Reversible.** Anyone can change their mind at any point, even if they said yes before.

## When there is no consent
A person cannot consent if they are asleep, unconscious, or too affected by drink or drugs to decide. A child cannot consent to sexual activity with an adult. Freezing, staying silent or not fighting back is a common response to fear. It does not mean yes.

## Relationships do not cancel consent
Being married, dating, or having had sex before does not remove the right to say no.

## If you are unsure
Stop and ask. "Are you comfortable with this?" is a simple question. If the answer is no, unclear or hesitant, do not continue.`,
    "How do you usually let people know when you are uncomfortable?\nWhat makes it easier for someone to say no to you?",
    `? Someone agreed at first, then says they want to stop. What does that mean?
* Consent has ended, and the activity must stop
- They already agreed, so it can continue
> Anyone can change their mind at any time.
? A person says nothing and does not move. Is that consent?
- Yes, because they did not say no
* No, silence or freezing is not consent
> Freezing is a common response to fear. Consent needs a clear, free yes.
? Does being in a relationship mean consent is automatic?
* No, consent is needed every time
- Yes, that is part of being a couple
> No relationship removes the right to say no.`,
  ),
  article(
    "healthy-relationships", "Signs of a healthy relationship", "Healthy relationships", "Young people",
    "Healthy relationships leave you feeling respected, safe and free to be yourself, even when you disagree.",
    `Every relationship has disagreements. What matters is how people treat each other through them.

## What to look for
- You can say no without being punished for it.
- You can spend time with friends and family.
- You make decisions together, including about money.
- You each have privacy, including on your phone.
- When someone gets it wrong, they apologise and change.

## Warning signs
- Checking your phone, location or messages.
- Jealousy that is presented as love.
- Insults, or jokes that leave you feeling small.
- Pressure to have sex or send images.
- Fear of how the other person will react.

One warning sign is worth taking seriously. A pattern of them is a reason to talk to someone you trust.

## Leaving safely
Leaving an abusive relationship can be a risky time. If you are afraid of someone's reaction, speak to a specialist organisation before you tell them. The [Get Help page](/get-help) explains where to start.`,
    "Which of your relationships leave you feeling most like yourself?\nIs there anyone whose reactions you plan your day around?",
    `? Your partner asks for your phone password "to prove you trust them". What is this?
- A normal part of a serious relationship
* A warning sign, because you have a right to privacy
> Trust does not require giving up your privacy.
? Which of these is a sign of a healthy relationship?
* You can disagree without being afraid
- You never disagree about anything
> Disagreement is normal. Fear is not.`,
  ),
  article(
    "setting-boundaries", "Setting boundaries and keeping them", "Boundaries", "Everyone",
    "A boundary tells people what is and is not all right with you. You can set one without giving a reason.",
    `A boundary is a limit you set to protect your body, time, feelings, money or privacy.

## How to say it
Short and clear works best:
- "I don't want to be touched."
- "I'm not going to talk about that."
- "I can't lend you money."
- "I'm leaving now."

You do not have to justify a boundary. Long explanations can give someone room to argue.

## When someone pushes back
Repeat the same sentence calmly. Notice what they do next. A person who respects you may be disappointed, but they will adjust. A person who sulks, threatens or keeps testing you is showing you something important.

## When it is not safe
In an abusive situation, stating a boundary may increase the danger. If that is true for you, your safety comes first. It is not a failure to stay quiet and look for help another way.`,
    "Where in your life would a clear limit help you most?\nWhat short sentence could you use?",
  ),
  article(
    "recognising-grooming", "How to recognise grooming", "Grooming", "Parents and guardians",
    "Grooming is when someone builds trust in order to abuse or exploit. It can happen in person or online.",
    `Grooming is often slow and can look like kindness. The person may be a stranger, a relative, a neighbour, a leader or someone the family trusts.

## Common steps
- Choosing someone who seems lonely, unsupported or eager to please.
- Giving attention, gifts, money, lifts or special treatment.
- Creating secrets, such as "Don't tell anyone, they wouldn't understand."
- Pulling the person away from family and friends.
- Introducing sexual talk, images or touch little by little.
- Using guilt, shame or threats to keep it hidden.

## Signs a child may be affected
- New gifts or money they will not explain.
- Secrecy about a person, phone or account.
- Sudden changes in mood, sleep, schoolwork or behaviour.
- Fear of, or strong attachment to, a particular adult.

These signs can have other causes. They are a reason to ask gently, not to accuse.

## What to do
Stay calm and thank the child for telling you. Make it clear they are not in trouble. Do not confront the person yourself, and do not delete messages, because they may be needed as evidence. Contact the police or a child protection service.`,
    "Does each child in your care know which adults they could tell?\nHow would you want to react if they told you something hard to hear?",
    `? An adult gives a child gifts and asks them to keep it secret. What should you do?
* Take it seriously and ask gently about it
- Ignore it, because gifts are harmless
> Secrets between an adult and a child are a warning sign.
? You find worrying messages on a child's phone. What is best?
- Delete them so the child cannot see them again
* Keep them and contact the police or a child protection service
> Messages may be needed as evidence.`,
  ),
  article(
    "spotting-manipulation", "Spotting manipulation", "Manipulation", "Everyone",
    "Manipulation works by making you doubt yourself. Naming the tactic can help you trust your judgement again.",
    `Manipulation is an attempt to control what you do by influencing how you feel, without being honest about it.

## Tactics to know
- **Guilt.** "After everything I've done for you."
- **Denying reality.** "That never happened. You're imagining things." This is often called gaslighting.
- **Love that comes and goes.** Intense affection, followed by coldness when you do not comply.
- **Threats of self-harm** used to stop you from leaving.
- **Rushing you** so you have no time to think or ask anyone.

## What helps
- Take time. "I'll answer you tomorrow" is a full reply.
- Write down what happened while you remember it, if it is safe to keep a note.
- Ask someone outside the situation how it looks to them.
- Notice how you feel after contact: confused, guilty and tired is a pattern worth examining.

If someone threatens to harm themselves, contact emergency services or their family. You are not responsible for managing it alone.`,
    "Is there someone you often leave feeling confused or guilty?\nWho could you ask for an outside view?",
  ),
  article(
    "after-sexual-violence", "What to do after sexual violence", "Sexual violence", "Everyone",
    "You decide what happens next. This guide covers safety, medical care, evidence and support, in the order that may help.",
    `What happened was not your fault. There is no correct way to react. Shock, numbness, anger, tears and calm are all common.

## First, get somewhere safe
Go to a safe place, or contact someone you trust to be with you. If you are in danger, contact emergency services.

## Medical care
Getting medical care soon matters, even if you have no visible injuries. You can ask for care without deciding whether to report.
- Treatment to help prevent HIV needs to start as soon as possible, and within 72 hours.
- Emergency contraception works best the sooner it is taken, and can be used up to five days afterwards.
- A health worker can check injuries and talk to you about testing and treatment for other infections.

If more time has passed, care is still worth having.

## If you may want to report
You do not have to decide now. If you can, avoid washing before a medical examination, and keep the clothes you were wearing in a paper bag. If you have already washed, you can still be examined and you can still report.

## Support for how you feel
Effects can appear straight away or years later. A counsellor trained in trauma can help. The [Get Help page](/get-help) explains the options.`,
  ),
  article(
    "supporting-a-survivor", "How to support someone who tells you", "Sexual violence", "Friends and family",
    "Listen, believe and let them lead. You do not need perfect words to make a difference.",
    `Telling someone takes courage. How the first person responds can affect whether they seek help again.

## Things to say
- "I believe you."
- "It was not your fault."
- "Thank you for telling me."
- "What would help right now?"

## Things to avoid
- Asking why they did not leave, fight or speak sooner.
- Pressing for details.
- Telling them what they must do.
- Confronting the person responsible, which can put them in more danger.
- Sharing what they told you without permission.

## Practical help
Offer to go with them to an appointment, look after children, or help them find a specialist service. If the person is a child, or someone is at serious risk, you may need to tell the police or a child protection service. Explain what you are doing and why.

## Look after yourself too
Hearing this can be hard. You can seek support for yourself without giving away who told you.`,
    "How do you usually respond when someone tells you something painful?\nWhat could you offer that leaves the choice with them?",
  ),
  article(
    "understanding-emotional-abuse", "Understanding emotional abuse", "Emotional abuse", "Everyone",
    "Abuse does not have to be physical. Repeated humiliation, control and isolation cause real harm.",
    `Emotional abuse is a pattern of behaviour that wears down someone's confidence and freedom. It can happen between partners, in families, at work or in places of worship.

## What it can look like
- Constant criticism, insults or humiliation.
- Controlling money, clothes, movement or friendships.
- Threatening to take children away, share private information or cause harm.
- Refusing to speak for days as a punishment.
- Blaming you for their behaviour.

## How it can affect you
You may feel anxious, exhausted or ashamed, or no longer trust your own judgement. These are effects of what is being done to you. They are not weaknesses.

## Small steps
- Tell one person you trust.
- Keep important documents and some money somewhere safe, if you can.
- Contact a specialist service. You do not need injuries, or a decision to leave, to ask for help.`,
    "What would you say to a friend who described your situation as theirs?",
  ),
  article(
    "living-through-rejection", "Living through rejection", "Rejection", "Everyone",
    "Being rejected by family, a partner or a community hurts deeply. It does not measure your worth.",
    `Rejection can follow abuse. Some people are blamed, disbelieved or pushed out after they speak. Others are rejected because of pregnancy, illness, disability, or simply because someone else could not give what they needed.

## Why it hurts
People need to belong. Losing that can affect sleep, appetite, concentration and hope. The pain is real, and it is a normal response.

## What can help
- **Name it.** "I was rejected, and it hurt" is more accurate than "I am unlovable."
- **Keep a routine.** Regular meals, sleep and movement help on hard days.
- **Look for belonging in more than one place.** A class, a group, a faith community or a neighbour can each hold a part of it.
- **Take reconnection slowly.** You do not have to return to people who harmed you.

If you feel hopeless or think about ending your life, please contact emergency services or a helpline now. [Find A Helpline](https://findahelpline.com) lists services by country.`,
    "Whose opinion of you have you been carrying?\nWhere do you feel welcome, even a little?",
  ),
  article(
    "rebuilding-self-worth", "Rebuilding self-worth", "Self-worth", "Everyone",
    "Abuse can teach you to think badly of yourself. With time and support, that can be unlearned.",
    `If someone has put you down for a long time, their voice can start to sound like your own. Rebuilding self-worth begins with noticing the difference.

## Start small
- Keep one promise to yourself each day, however small.
- Write down one thing you handled, not only what went wrong.
- When a harsh thought comes, ask who first said it to you.
- Learn something new. Progress you can see builds confidence.

## Choose your company
Spend more time with people who are glad when things go well for you. Spend less with people who need you to feel small.

## Expect it to be uneven
Good weeks and difficult weeks can sit side by side. A hard day does not undo your progress. A counsellor can help if you feel stuck.`,
    "What is one thing you handled this week?\nWhat promise to yourself could you keep tomorrow?",
  ),
  article(
    "trauma-and-mental-health", "Trauma and your mental health", "Mental health", "Everyone",
    "Flashbacks, numbness and trouble sleeping are common after trauma. Help is available, and people do recover.",
    `Trauma affects the body as well as the mind. After something frightening, the brain can stay on alert long after the danger has passed.

## Common effects
- Memories or dreams that feel as if it is happening again.
- Feeling numb, distant or unreal.
- Being easily startled, angry or tearful.
- Trouble sleeping or concentrating.
- Avoiding places, people or conversations.

## When a memory takes over
Try naming five things you can see, four you can touch, three you can hear, two you can smell and one you can taste. Press your feet to the floor and breathe out slowly. This can bring you back to the present.

## When to seek help
Speak to a doctor or a qualified counsellor if the effects last more than a few weeks, get worse, or make daily life difficult. If you might harm yourself, contact emergency services or a helpline straight away. [Find A Helpline](https://findahelpline.com) lists services by country.

This article is general information. It does not replace advice from a health professional.`,
    "What helps you feel steady, even for a few minutes?",
  ),
  article(
    "protecting-children", "Keeping children safe", "Child protection", "Teachers",
    "Children are safer when they know their bodies belong to them and which adults will listen.",
    `Protecting children is an adult responsibility. Teaching them about safety helps, but it never makes a child responsible for preventing abuse.

## Teach early and simply
- Use the correct names for body parts.
- Explain that nobody should touch their private parts, or ask to be touched, except when a carer or health worker needs to help keep them clean or well.
- Let them refuse hugs and kisses, including from relatives.
- Explain the difference between a surprise, which is told soon, and a secret that feels bad.
- Help them name several adults they could tell.

## If a child tells you
- Stay calm and listen.
- Say that you believe them and that they did the right thing.
- Do not promise to keep it secret. Say you need to tell people who can help.
- Ask only what you need to know that they are safe. Leave detailed questions to trained professionals.
- Write down their own words as soon as you can.
- Report it the same day, following your school or organisation's safeguarding procedure, or to the police or a child protection service.`,
    "Does your school or group have a named safeguarding lead?\nWould every child know how to reach them?",
    `? A child says, "Promise you won't tell." What should you say?
- "I promise."
* "I can't promise that, but I will only tell people who can help keep you safe."
> A false promise can damage trust and delay protection.
? After a child tells you something, how much should you ask?
* Only enough to know whether they are safe now
- Everything, so that you have the full story
> Trained professionals should ask the detailed questions.`,
  ),
  article(
    "staying-safe-online", "Staying safe online", "Online safety", "Young people",
    "How to protect your accounts, spot risky contact and respond if someone threatens to share your images.",
    `Most contact online is ordinary. A few habits make the risky kind easier to spot and stop.

## Protect your accounts
- Use a different, long password for each account, and turn on two-step verification.
- Check which apps can see your location.
- Sign out on shared devices.

## Be careful when someone
- Wants to move to a private chat quickly.
- Asks for photos, money or secrecy.
- Avoids video calls or has a story that keeps changing.
- Offers a job, a prize or modelling work that needs payment or images first.

## If someone threatens to share your images
- Do not pay and do not send more. Paying often leads to more demands.
- Save the messages, usernames and links, then block the account.
- Report it to the platform and the police.
- Tell someone you trust. If you are under 18, tell a safe adult.

You are not to blame, even if you chose to share the image. The person making threats is responsible.`,
    "Which of your accounts would be hardest to lose?\nWho would you tell if something went wrong online?",
    `? Someone threatens to post your private photos unless you pay. What should you do first?
- Pay once so that it ends
* Do not pay, save the evidence and tell someone you trust
> Paying often leads to more demands.
? Which request is a warning sign?
* "Let's keep this between us. Send me a photo."
- "Shall we meet in the library with the others?"
> Asking for secrecy and images together is a clear warning sign.`,
  ),
  programme(
    "awareness-and-prevention", "Awareness and prevention",
    "Campaigns, school and community sessions, workshops and public education.",
    `We help people recognise abuse, understand consent and respond well when someone speaks up.

## What it covers
- Awareness campaigns
- Sessions in schools and communities
- Workshops and public education

## Who it is for
Schools, faith groups, community associations, workplaces and youth groups. Tell us about your group and we will discuss what would suit it.`,
  ),
  programme(
    "women-and-youth-empowerment", "Women's and youth empowerment",
    "Programmes that build confidence, leadership and independence.",
    `We work with women and young people to build confidence, make informed choices and take up opportunities.

## What it covers
- Group learning and discussion
- Leadership and confidence building
- Links to training, mentoring and work`,
  ),
  programme(
    "skills-and-enterprise", "Skills and enterprise",
    "Vocational and digital training, entrepreneurship support and practical life skills.",
    `Earning an income can make other choices possible. We aim to connect people with practical training and the support to use it.

## What it covers
- Vocational training
- Digital skills
- Support for starting a small business
- Everyday life skills

Training is arranged with instructors, educators and businesses. If you can offer free or subsidised places, please [partner with us](/partner).`,
  ),
  programme(
    "education-support", "Education support",
    "Scholarships, learning materials and access to courses.",
    `We look for ways to help people start, continue or return to education.

## What it covers
- Scholarships and sponsorship
- Books and learning materials
- Access to courses and certification

Support depends on what sponsors make available. Register your interest and we will tell you what is open.`,
  ),
  programme(
    "welfare-support", "Welfare support",
    "Essential items for individuals and families in need.",
    `Basic needs come first. We collect and share essential items with people who need them.

## What it covers
- Sanitary pads and toiletries
- Food and clothing
- Books and school supplies
- Baby products

You can [offer items](/donate) at any time.`,
  ),
  programme(
    "careers-and-mentoring", "Careers and mentoring",
    "Mentorship, internships, apprenticeships and preparation for work.",
    `We connect people with mentors and employers, and help them prepare for work.

## What it covers
- Career guidance and mentoring
- Internships and apprenticeships
- CVs, interviews and readiness for work

Employers and mentors can [offer opportunities](/partner).`,
  ),
  programme(
    "mental-health-and-wellbeing", "Mental health and wellbeing",
    "Wellbeing education, with referrals to qualified professionals.",
    `We share practical information about mental health and help people reach qualified professionals.

## What it covers
- Wellbeing education
- Group sessions on coping and recovery
- Referral to qualified counsellors and health services

We do not provide diagnosis or treatment ourselves. If you need support now, go to [Get Help](/get-help).`,
  ),
  programme(
    "faith-and-encouragement", "Faith and encouragement",
    "Optional spiritual encouragement for those who want it.",
    `Some people find strength in faith. We offer spiritual encouragement to those who ask for it.

This is always optional. It is never a condition for receiving any other support, and people of every belief and none are welcome in all our programmes.`,
  ),
  { type: "person", slug: "glory-chuks-amacha", data: { title: "Glory Chuks-Amacha", role: "Founder" } },
];
