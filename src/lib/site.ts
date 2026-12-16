export const company = {
  legalName: "Halili & Co Accountancy Ltd",
  tradingName: "Halili & Co. Accountancy",
  companyNumber: "17587715",
  email: "info@haliliaccountancy.co.uk",
  street: "37 Mill Street",
  locality: "Bedford",
  postcode: "MK40 3EU",
  country: "United Kingdom",
} as const;

function publicText(name: string, max: number): string {
  const raw = process.env[name]?.trim() ?? "";
  if (!raw || raw.length > max || /[<>]/.test(raw) || /[\r\n]/.test(raw)) {
    return "";
  }
  return raw;
}

export function publicPhone(): string {
  const raw = publicText("NEXT_PUBLIC_PHONE", 30);
  return /^[0-9+().\s-]{7,30}$/.test(raw) ? raw : "";
}

export const openingHours = [
  {
    label: "Monday – Friday",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:30",
  },
  { label: "Saturday", days: ["Saturday"], opens: "09:00", closes: "17:00" },
  { label: "Sunday", days: ["Sunday"], opens: "10:00", closes: "15:00" },
] as const;

export function canonicalSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://haliliaccountancy.co.uk";
  try {
    return new URL(raw).origin;
  } catch {
    return "https://haliliaccountancy.co.uk";
  }
}

export const nav = [
  { href: "/#who", label: "Who we help" },
  { href: "/#services", label: "Services" },
  { href: "/#software", label: "Xero & QuickBooks" },
  { href: "/#how", label: "How we work" },
  { href: "/#about", label: "About" },
] as const;

export const services = [
  {
    number: "01",
    icon: "ledger",
    title: "Accounting & year-end accounts",
    description:
      "Annual accounts for limited companies and sole traders, filing with Companies House, confirmation statements and corporation tax returns.",
  },
  {
    number: "02",
    icon: "receipt",
    title: "Bookkeeping",
    description:
      "Monthly or quarterly bookkeeping in Xero or QuickBooks: bank reconciliations, receipts, invoices and management reports you can actually read.",
  },
  {
    number: "03",
    icon: "mtd",
    title: "Making Tax Digital (MTD)",
    description:
      "Getting sole traders and landlords ready for MTD for Income Tax — software set-up, digital records and quarterly updates to HMRC.",
  },
  {
    number: "04",
    icon: "vat",
    title: "VAT returns",
    description:
      "VAT registration, scheme advice (standard, flat rate, cash accounting) and MTD-compliant quarterly returns, checked and filed on time.",
  },
  {
    number: "05",
    icon: "payroll",
    title: "Payroll & CIS",
    description:
      "Weekly or monthly payroll with RTI submissions, payslips, pensions auto-enrolment and P60s — plus CIS returns and statements for contractors and subcontractors.",
  },
  {
    number: "06",
    icon: "tax",
    title: "Self Assessment & tax",
    description:
      "Personal tax returns for the self-employed, landlords and company directors, with HMRC registration and correspondence handled for you.",
  },
  {
    number: "07",
    icon: "formation",
    title: "Company formations",
    description:
      "Setting up a new limited company: registration with Companies House, registered office, share structure, and HMRC registration for corporation tax, VAT and PAYE.",
  },
] as const;

export const audiences = [
  {
    icon: "user",
    title: "Sole traders",
    body: "Self Assessment, bookkeeping and MTD for Income Tax.",
    tags: ["Self Assessment", "MTD", "Bookkeeping"],
  },
  {
    icon: "home",
    title: "Landlords",
    body: "Rental income, allowable expenses and quarterly MTD updates, all kept in order.",
    tags: ["Rental accounts", "MTD", "Tax returns"],
  },
  {
    icon: "building",
    title: "Limited companies",
    body: "Year-end accounts, corporation tax, VAT and payroll for directors who want to focus on growth.",
    tags: ["Year-end", "VAT", "Payroll"],
  },
  {
    icon: "hardhat",
    title: "Contractors & CIS",
    body: "Monthly CIS returns, subcontractor statements and payroll for the construction trade.",
    tags: ["CIS returns", "Payroll", "VAT"],
  },
] as const;

export const marquee = [
  "Xero",
  "QuickBooks",
  "Making Tax Digital",
  "HMRC",
  "Companies House",
  "CIS",
  "RTI Payroll",
] as const;

export const software = [
  {
    name: "Xero",
    body: "Cloud accounting for small businesses and limited companies. We look after your bank feeds, invoicing, VAT and MTD submissions, and payroll in Xero.",
    tags: ["Set-up & migration", "Bank reconciliation", "MTD VAT filing", "Training"],
  },
  {
    name: "QuickBooks",
    body: "Popular with sole traders, landlords and growing businesses. We keep your QuickBooks records tidy and ready for MTD for Income Tax, VAT and year end.",
    tags: ["Set-up & migration", "Receipt capture", "MTD for Income Tax", "Training"],
  },
] as const;

export const steps = [
  {
    numeral: "i.",
    title: "Free consultation",
    body: "In person at Mill Street, by phone or video. We learn how your business runs.",
  },
  {
    numeral: "ii.",
    title: "Fixed-fee quote",
    body: "A clear monthly or annual price in writing. No hourly billing, no hidden extras.",
  },
  {
    numeral: "iii.",
    title: "Easy onboarding",
    body: "We handle the switch from your old accountant and set up your software.",
  },
  {
    numeral: "iv.",
    title: "Deadlines handled",
    body: "We track every HMRC and Companies House date and remind you well ahead.",
  },
] as const;

export const printTags = [
  "Printing & copying",
  "Scanning",
  "Business cards & flyers",
  "Office stationery",
  "School supplies",
] as const;

export const highlights = [
  {
    title: "One named contact",
    body: "The same person looks after your books, your returns and your questions.",
  },
  {
    title: "Fixed fee, agreed up front",
    body: "A clear monthly or annual price in writing. No hourly billing, no surprises.",
  },
] as const;

export const faqs = [
  {
    question: "Do you only work with businesses in Bedford?",
    answer:
      "No. Our office is at 37 Mill Street in Bedford, but we work with sole traders, landlords and limited companies across the UK by phone, video and email.",
  },
  {
    question: "How do your fees work?",
    answer:
      "After a free consultation we send a fixed monthly or annual quote in writing. You know exactly what you will pay before any work begins — no hourly billing and no hidden extras.",
  },
  {
    question: "Can you take over from my current accountant?",
    answer:
      "Yes. We handle the professional clearance with your previous accountant, collect your records and set up your software so the switch is easy.",
  },
  {
    question: "Am I ready for Making Tax Digital for Income Tax?",
    answer:
      "If you are self-employed or a landlord, MTD for Income Tax changes how you keep records and report to HMRC. We help you choose software, set up digital records and submit your quarterly updates.",
  },
  {
    question: "Which accounting software do you support?",
    answer:
      "We work daily in Xero and QuickBooks. If you are already on one we work in your existing file; if you are starting fresh we help you choose, set it up and learn it.",
  },
] as const;
