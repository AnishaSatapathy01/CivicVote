export interface CandidateData {
    name: string;
    partyBg:string;
    partyColor:string;
    initials: string;
    background: string;
    party: string,
    experience: string;
    PolicyPriorities: string[];
    publicrecords: string,
    Sources: string;
}

export interface ComparisonRow {
    label: string;
    key: keyof Omit<CandidateData, "name" | "color" | "party">;
}

export const CANDIDATES: CandidateData[] = [
    {
        name: "Rachel Foster",
        partyBg:"#FFE2E2",
        partyColor:"#9F0712",
        initials: "RF",
        party: "Labour Party",
        background: "Rachel Foster is a former NHS nurse and trade union organiser who has spent two decades campaigning for public healthcare reform and workers' rights across London constituencies.",
        experience: "12 years as City Councillor",
        PolicyPriorities: ["Affordable housing expansion", "Green energy investment", "NHS funding increase"],
        publicrecords:"First-Time candidate",
        Sources: "rachelfoster.org",
    },
    {
        name: "Sophie Martinez",
        partyBg:"#DBEAFE",
        partyColor:"#193CB8",
        initials: "SM",
        party: "Conservative Party",
        background: "Sophie Martinez is a constitutional lawyer and digital rights advocate who has advised parliamentary committees on data privacy legislation and civil liberties reform.",

        experience: "Former Treasury Advisor",
        PolicyPriorities: ["Tax relief for SMEs", "Stronger border controls", "Defence spending boost"],
        publicrecords:"First-Time candidate",
        Sources: "sophiemartinez.co.uk",
    },
    {
        name: "Michael Harrison",
        partyBg:"#BEDBFF",
        partyColor:"#193CB8",
        initials: "MH",
        party: "Conservative Party",
        background: "Michael Harrison is a former corporate solicitor who has represented Cities of London and Westminster since 2019, focusing on financial sector growth and urban regeneration.",
        experience: "NGO Director, 8 years",
        PolicyPriorities: ["Electoral reform", "EU relationship rebuild", "Mental health funding"],
        publicrecords:"First-Time candidate",
        Sources: "michaelharrison.com",
    },
    {
        name: "Priya Nair",
        partyBg:"#ccf1c4",
        partyColor:"#006e12",
        initials: "PN",
        party: "Green Party",
        background: "Priya Nair is an environmental scientist and climate activist who has led grassroots campaigns on air quality, sustainable transport, and green energy transition across urban communities.",
        experience: "Environmental Lawyer",
        PolicyPriorities: ["Net zero by 2035", "Free public transport", "Universal basic income"],
        publicrecords:"First-Time candidate",
        Sources: "priyanair.green",
    },
    {
        name: "David Huang",
        partyBg:"#FEF9C2",
        partyColor:"#894B00",
        initials: "DH",
        party: "Liberal Democrats",
        background: "David Huang is a self-made entrepreneur and fintech investor who built several successful startups before entering politics, advocating for lower taxes and reduced government intervention in business.",
        experience: "Entrepreneur, 20+ years",
        PolicyPriorities: ["NHS privatisation review", "Flat income tax", "Deregulation drive"],
        publicrecords:"First-Time candidate",
        Sources: "davidhuang.uk",
    },
];

export const COMPARISON_ROWS: ComparisonRow[] = [

    { label: "Background", key: "background" },
    { label: "Experience", key: "experience" },
    { label: "Policy Priorities", key: "PolicyPriorities" },
    { label: "Public Records", key: "publicrecords" },
    { label: "Sources", key: "Sources" },
];

