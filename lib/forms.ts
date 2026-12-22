/** Public forms. Each asks only for what is needed to reply; none asks for an account of abuse. */
export type Field = {
  name: string; label: string; type: "text" | "email" | "tel" | "long" | "select" | "checks" | "consent" | "hidden";
  options?: string[]; required?: boolean; hint?: string; autoComplete?: string;
};
export type FormDef = { id: string; title: string; button: string; done: string; fields: Field[] };

const name: Field = { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" };
const email: Field = { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email" };
const phone: Field = { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" };
const location: Field = { name: "location", label: "Town or city, and country", type: "text", required: true };
const availability: Field = { name: "availability", label: "Availability", type: "text", required: true, hint: "For example, Saturday mornings" };
const consent: Field = { name: "consent", label: "I agree that R.A.R.E. may use these details to reply to me.", type: "consent", required: true };

export const forms: FormDef[] = [
  {
    id: "support", title: "Support requests", button: "Send private request",
    done: "Your request has been sent. We will contact you only in the way and at the time you chose. If you are in danger before then, please contact emergency services.",
    fields: [
      { name: "name", label: "What should we call you?", type: "text", hint: "Optional. It does not have to be your real name.", autoComplete: "off" },
      { name: "method", label: "Safest way to reach you", type: "select", options: ["Phone call", "Text message", "WhatsApp", "Email"], required: true },
      { name: "contact", label: "Number or address for that contact", type: "text", required: true, hint: "Use one that only you can see, if possible.", autoComplete: "off" },
      { name: "time", label: "Safe time to contact you", type: "text", required: true, hint: "For example, weekdays after 2pm" },
      {
        name: "help", label: "What kind of help would you like?", type: "checks", required: true,
        options: ["Someone to call me back", "Counselling or mental health", "Medical care", "Legal help", "Somewhere safe to stay", "Essential items", "Help for someone else", "I am not sure"],
      },
      { name: "consent", label: "I agree that R.A.R.E. may contact me about this request.", type: "consent", required: true },
    ],
  },
  {
    id: "volunteer", title: "Volunteers", button: "Send registration",
    done: "Thank you for registering. We review every registration before we offer a role, and will reply by email.",
    fields: [
      name, email, phone, location,
      { name: "interests", label: "Areas of interest", type: "checks", required: true, options: ["Campaigns", "Events", "Administration", "Outreach", "Training", "Fundraising", "Communications"] },
      { name: "skills", label: "Relevant skills", type: "long" },
      availability,
      { name: "safeguarding", label: "I have read the safeguarding expectations and agree to follow them.", type: "consent", required: true },
      consent,
    ],
  },
  {
    id: "professional", title: "Professionals", button: "Send expression of interest",
    done: "Thank you. We check qualifications and references before making any referral, and will reply by email.",
    fields: [
      name, email, phone, location,
      { name: "area", label: "Professional area", type: "select", required: true, options: ["Counselling or psychology", "Medical", "Legal", "Social work", "Teaching or training", "Mentoring", "Communications", "Other"] },
      { name: "experience", label: "Qualifications and experience", type: "long", required: true },
      { name: "service", label: "Service you can offer", type: "long", required: true },
      consent,
    ],
  },
  {
    id: "partner", title: "Partner offers", button: "Send offer",
    done: "Thank you for your offer. We review each one and will reply by email.",
    fields: [
      { ...name, label: "Organisation or your name", autoComplete: "organization" }, email, phone, location,
      {
        name: "offer", label: "What you can offer", type: "checks", required: true,
        options: ["Training places", "Sponsorship of education or certification", "Professional services", "Accommodation or shelter", "Jobs, internships or apprenticeships", "Corporate sponsorship or grant", "Equipment or starter kits", "Venue, transport or logistics", "Institutional partnership"],
      },
      availability,
      { name: "conditions", label: "Any conditions", type: "long" },
      { name: "notes", label: "Anything else we should know", type: "long" },
      consent,
    ],
  },
  {
    id: "donation", title: "Donation enquiries", button: "Send donation enquiry",
    done: "Thank you. We will reply by email with how to complete your gift.",
    fields: [
      { ...name, label: "Your name or organisation" }, email, phone, location,
      { name: "gift", label: "What you would like to give", type: "checks", required: true, options: ["One-time donation", "Regular donation", "Donation to a specific programme", "Essential items", "Sponsorship of a person's training or education"] },
      { name: "details", label: "Details", type: "long", hint: "For example, the items and quantity, or the programme. Please do not enter card or bank details." },
      consent,
    ],
  },
  {
    id: "event", title: "Event registrations", button: "Register",
    done: "You are registered. Please check the event page for any changes before you travel.",
    fields: [
      { name: "event", label: "Event", type: "hidden", required: true }, name, email, phone,
      { name: "access", label: "Access or other needs", type: "text", hint: "Optional" }, consent,
    ],
  },
  {
    id: "interest", title: "Programme interest", button: "Register interest",
    done: "Thank you. We will contact you by email when there is something suitable.",
    fields: [{ name: "programme", label: "Programme", type: "hidden", required: true }, name, email, phone, location, consent],
  },
  {
    id: "general", title: "General enquiries", button: "Send message",
    done: "Your message has been sent. We will reply by email.",
    fields: [
      name, email, phone,
      { name: "category", label: "What is this about?", type: "select", required: true, options: ["General question", "Media request", "Institutional enquiry", "My personal information", "Safeguarding concern"] },
      { name: "message", label: "Message", type: "long", required: true, hint: "Please do not include details of abuse here." },
      consent,
    ],
  },
];

export const formDef = (id: string) => forms.find((f) => f.id === id);
export const submissionStatuses = ["new", "in review", "contacted", "referred", "accepted", "closed"];
