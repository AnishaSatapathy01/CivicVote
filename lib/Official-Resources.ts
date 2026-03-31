export interface Resource {
  title: string;
  description: string;
  href: string;
}

export const resources: Resource[] = [
  {
    title: "Register to Vote",
    description: "Official UK government voter registration service",
    href: "https://www.gov.uk/register-to-vote",
  },
  {
    title: "GOV.UK Voting Guide",
    description: "Complete guide to voting in UK elections",
    href: "https://www.gov.uk/voting-in-the-uk",
  },
  {
    title: "Electoral Commission",
    description: "Independent body overseeing UK elections",
    href: "https://www.electoralcommission.org.uk",
  },
  {
    title: "Democracy Club",
    description: "Find your candidates and polling station",
    href: "https://democracyclub.org.uk",
  },
];