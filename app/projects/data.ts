export type Project = {
  name: string;
  description: string;
  /** Small mono line under the description */
  meta: string;
  /** External link, opens in a new tab */
  href: string;
  /** Logo in /public/projects/ (svg or png) */
  logo: string;
};

// Replace each href with the real project URL.
export const projects: Project[] = [
  {
    name: "Neroo: Paid Group Manager",
    description:
      "A playful, interactive experience for community monetisation on Telegram and WhatsApp. Neroo is powered by Paystack for payments and is available on the web, Android and iOS.",
    meta: "Fintech · Modern Design",
    href: "https://neroobot.com/",
    logo: "/projects/neroo.png",
  },
  {
    name: "Readies",
    description:
      "An all-in-one payments platform for modern African businesses. I built and shipped the Readies website, and led QA and testing across its payment gateway API endpoints.",
    meta: "Payment Gateway · Fintech · API Testing & QA",
    href: "https://readies.ng/",
    logo: "/projects/readies.png",
  },
  {
    name: "Kaduna State GovTech Platform",
    description:
      "A digital platform for the Kaduna State Government that provides reliable and transparent revenue management for tax assessment, payments and administration in tertiary education across the state.",
    meta: "GovTech · Payment Processing · Aggregation Analytics",
    href: "https://kadtertiary.payprosolutionsltd.com/",
    logo: "/projects/statelogo.png",
  },
  {
    name: "Gombe Electronic School Management System",
    description:
      "A platform for every sector of education in Gombe State, bringing higher education, basic-education administration and quality assurance together into a single, transparent digital platform.",
    meta: "GovTech · Payment Processing · Aggregation Analytics",
    href: "https://gesms.payprosolutionsltd.com/",
    logo: "/projects/gombe.png",
  },
  {
    name: "Manam Professional Services",
    description:
      "A consulting firm providing professional services to businesses and individuals, guiding them through tax complexities, growth decisions and effective team building.",
    meta: "Consulting · Professional Services",
    href: "https://manamprofessionals.com/",
    logo: "/projects/manam.png",
  },
];
