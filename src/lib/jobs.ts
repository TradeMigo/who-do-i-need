/** Trade categories, matching TradeMigo's categories so "Get quotes" links open the right form. */
export type TradeCategory =
  | "electrician" | "plumber" | "roofer" | "builder" | "handyman" | "gas-engineer" | "carpenter" | "painter" | "cleaner"
  | "bathroom" | "flooring" | "gardener" | "plasterer" | "windows-doors" | "removals" | "mobile-mechanic" | "other";

/**
 * Content for the free "Who do I need?" checker. Every legal point links to an official source
 * (HSE, GOV.UK, Planning Portal, councils). Rules are for England. Keep it factual: no prices.
 *
 * To add a job, copy an existing entry, give it a unique kebab-case id and link at least one official
 * source for any legal point. `npm test` checks the basics.
 */

export type Rule = "law" | "regs" | "none";
export interface Source { label: string; url: string }
export interface Job {
  id: string; group: string; label: string; keywords: string; category: TradeCategory; who: string;
  rule: Rule; ruleLabel: string; law: string[]; check: string[]; paperwork: string[]; sources: Source[];
}

const S = {
  hseHome: { label: "HSE: gas safety for home owners", url: "https://www.hse.gov.uk/gas/domestic/faqownerocc.htm" },
  hseWet: { label: "HSE: who can do gas work", url: "https://www.hse.gov.uk/gas/landlords/safetycheckswhocan.htm" },
  gasSafe: { label: "Gas Safe Register: check an engineer", url: "https://www.gassaferegister.co.uk/" },
  govNotify: { label: "GOV.UK: building work, replacements and repairs", url: "https://www.gov.uk/government/publications/building-work-replacements-and-repairs-to-your-home/building-work-replacements-and-repairs-to-your-home" },
  govCps: { label: "GOV.UK: competent person schemes", url: "https://www.gov.uk/building-regulations-competent-person-schemes" },
  ppElectrics: { label: "Planning Portal: electrics and building regulations", url: "https://www.planningportal.co.uk/permission/common-projects/electrics/building-regulations/" },
  ppMinor: { label: "Planning Portal: minor electrical works", url: "https://www.planningportal.co.uk/info/200130/common_projects/16/electrics/5" },
  elecReg: { label: "Electrical Competent Person register", url: "https://www.electricalcompetentperson.co.uk/" },
  ppWindows: { label: "Planning Portal: doors and windows", url: "https://www.planningportal.co.uk/info/200130/common_projects/14/doors_and_windows/2" },
  ppReroof: { label: "Planning Portal: re-roofing", url: "https://www.planningportal.co.uk/permission/common-projects/roof/building-regulations-re-roofing/" },
  ppRoofWork: { label: "Planning Portal: work to an existing roof", url: "https://www.planningportal.co.uk/permission/common-projects/roof/building-regulations-work-to-an-existing-roof/" },
  ppLoft: { label: "Planning Portal: roofs and lofts", url: "https://interactive.planningportal.co.uk/smart-search-house-elements/roof" },
  partyWall: { label: "GOV.UK: party walls and building work", url: "https://www.gov.uk/party-walls-building-works/work-tell-your-neighbour-about" },
  stove: { label: "Dorset Council: installing a wood burner", url: "https://www.dorsetcouncil.gov.uk/w/installation-of-a-wood-burner-or-multi-fuel-stove" },
  hetas: { label: "HETAS: find a registered installer", url: "https://www.hetas.co.uk/find-installer/" },
};

const GAS_CHECK = [
  "Ask to see their Gas Safe ID card before they start. The front shows their photo, licence number and expiry date.",
  "Turn the card over: the back lists the gas work they're qualified for, such as boilers, cookers or gas fires. Make sure your job is on it.",
  "Check the engineer or business on the Gas Safe Register website, or call 0800 408 5500.",
];
const INSURED = "Ask to see their public liability insurance and check it covers the dates of your job.";

export const JOBS: Job[] = [
  {
    id: "new-boiler", group: "Gas and heating", label: "New or replacement boiler", keywords: "boiler install combi swap heating gas",
    category: "gas-engineer", who: "A Gas Safe registered engineer qualified for boilers",
    rule: "law", ruleLabel: "Gas Safe required by law",
    law: [
      "Anyone working on gas appliances in your home must be a Gas Safe registered engineer and competent for that type of work. It's illegal for anyone else to do it.",
      "A new or replacement boiler also comes under building regulations. A registered installer tells your council and gives you a compliance certificate.",
    ],
    check: GAS_CHECK, paperwork: ["A Building Regulations compliance certificate for the new boiler", "The manufacturer's warranty registration"],
    sources: [S.hseHome, S.govNotify, S.gasSafe],
  },
  {
    id: "gas-repair", group: "Gas and heating", label: "Boiler repair or service, gas fire, gas hob or cooker", keywords: "boiler repair service breakdown gas fire hob cooker oven",
    category: "gas-engineer", who: "A Gas Safe registered engineer qualified for that appliance",
    rule: "law", ruleLabel: "Gas Safe required by law",
    law: ["Any work on a gas appliance, including fitting, repairing or servicing it, must be done by a Gas Safe registered engineer. A plumber who isn't registered can't do it."],
    check: [...GAS_CHECK, "HSE advises having gas appliances serviced at least once a year by a Gas Safe registered engineer."],
    paperwork: ["A written record of what was checked or repaired"],
    sources: [S.hseHome, S.hseWet, S.gasSafe],
  },
  {
    id: "radiators", group: "Gas and heating", label: "Radiators or heating pipes (no work on the boiler)", keywords: "radiator move add heating pipes towel rail",
    category: "plumber", who: "A plumber or heating engineer",
    rule: "regs", ruleLabel: "Gas Safe needed for the boiler connection",
    law: [
      "Someone who isn't Gas Safe registered can fit water pipes and radiators. But any work on the gas boiler itself, and the final connection of the pipework to the boiler, must be done by a Gas Safe registered engineer.",
      "Extending a central heating system can come under building regulations, so ask who will deal with that.",
    ],
    check: ["Ask whether any part of the job touches the boiler, and if so who will do that part.", INSURED],
    paperwork: ["A written quote that says exactly which radiators and pipes are included"],
    sources: [S.hseWet, S.govNotify],
  },
  {
    id: "fuse-box", group: "Electrics", label: "New fuse box (consumer unit)", keywords: "fuse box consumer unit board rcd upgrade",
    category: "electrician", who: "An electrician registered with a competent person scheme",
    rule: "regs", ruleLabel: "Building regulations apply (Part P)",
    law: [
      "Fitting a new or replacement consumer unit is notifiable work under Part P of the building regulations.",
      "A registered electrician can self-certify the work. If yours isn't registered, you have to apply to your council's building control before work starts.",
    ],
    check: ["Check the electrician on the Electrical Competent Person register.", INSURED],
    paperwork: ["An Electrical Installation Certificate", "A Building Regulations compliance certificate"],
    sources: [S.ppElectrics, S.ppMinor, S.elecReg],
  },
  {
    id: "rewire", group: "Electrics", label: "Rewire or a new circuit", keywords: "rewire new circuit electric car charger shed power cooker circuit",
    category: "electrician", who: "An electrician registered with a competent person scheme",
    rule: "regs", ruleLabel: "Building regulations apply (Part P)",
    law: [
      "Installing a complete new circuit is notifiable work under Part P of the building regulations, and a full rewire includes new circuits.",
      "A registered electrician self-certifies the work. Otherwise you need building control approval before work starts.",
    ],
    check: ["Check the electrician on the Electrical Competent Person register.", INSURED, "Ask whether making good (filling and plastering where cables run) is included."],
    paperwork: ["An Electrical Installation Certificate", "A Building Regulations compliance certificate"],
    sources: [S.ppElectrics, S.ppMinor, S.elecReg],
  },
  {
    id: "bathroom-electrics", group: "Electrics", label: "Electrics in a bathroom or shower room", keywords: "bathroom shower electric shower extractor fan lights",
    category: "electrician", who: "An electrician registered with a competent person scheme",
    rule: "regs", ruleLabel: "Building regulations apply (Part P)",
    law: ["Electrical work around baths and showers is notifiable, so it must be self-certified by a registered electrician or approved by building control."],
    check: ["Check the electrician on the Electrical Competent Person register.", INSURED],
    paperwork: ["An Electrical Installation Certificate or Minor Works Certificate", "A Building Regulations compliance certificate"],
    sources: [S.govNotify, S.ppElectrics, S.elecReg],
  },
  {
    id: "minor-electrics", group: "Electrics", label: "Swap sockets, switches or light fittings", keywords: "socket switch light fitting replace extra socket",
    category: "electrician", who: "A qualified electrician",
    rule: "none", ruleLabel: "Usually no building control needed",
    law: [
      "Like-for-like swaps and small changes outside a bathroom are usually not notifiable, so building control doesn't need to be told.",
      "The work should still be installed, tested and certificated to the wiring standard BS 7671.",
    ],
    check: [INSURED],
    paperwork: ["A Minor Electrical Installation Works Certificate"],
    sources: [S.ppMinor],
  },
  {
    id: "windows", group: "Windows, doors and roofs", label: "Replacement windows or external doors", keywords: "windows double glazing doors front door back door upvc",
    category: "windows-doors", who: "An installer registered with a competent person scheme, such as FENSA",
    rule: "regs", ruleLabel: "Building regulations apply",
    law: [
      "Building regulations have applied to replacement windows and doors since April 2002, covering things like heat loss, safety and fire escape.",
      "A registered installer can self-certify the work. If yours isn't registered, you'll need building control approval.",
    ],
    check: ["Before you sign, ask whether the installer can self-certify building regulations.", INSURED],
    paperwork: ["A compliance certificate (such as a FENSA certificate). Keep it: your buyer's solicitor will ask for it when you sell."],
    sources: [S.ppWindows, S.govCps],
  },
  {
    id: "roof-repair", group: "Windows, doors and roofs", label: "Roof repair (slipped tiles, flashing, a leak)", keywords: "roof leak tiles slates flashing gutter repair",
    category: "roofer", who: "A roofer",
    rule: "none", ruleLabel: "Small repairs usually need no application",
    law: ["Small repairs to an existing roof don't normally need a building regulations application."],
    check: [INSURED, "Ask how they'll get up safely (ladders or scaffolding) and whether that's in the price.", "Ask for a guarantee on the repair."],
    paperwork: ["A written quote and any guarantee"],
    sources: [S.ppRoofWork],
  },
  {
    id: "reroof", group: "Windows, doors and roofs", label: "New roof or re-roofing", keywords: "new roof reroof replace roof flat roof re-cover",
    category: "roofer", who: "A roofer",
    rule: "regs", ruleLabel: "Building regulations usually apply",
    law: [
      "Replacing a roof needs building regulations approval in most situations, for example because the insulation may need upgrading.",
      "Changing the covering to a different material, such as slate to tiles, is likely to need approval too.",
    ],
    check: ["Ask who will deal with building control, and whether that's in the price.", INSURED, "Ask how long the guarantee is and what it covers."],
    paperwork: ["A building control completion certificate", "The roofer's guarantee"],
    sources: [S.ppReroof, S.govNotify],
  },
  {
    id: "loft", group: "Building work", label: "Loft conversion", keywords: "loft conversion attic dormer",
    category: "builder", who: "A builder experienced in loft conversions",
    rule: "regs", ruleLabel: "Building regulations approval required",
    law: [
      "Converting a loft into a liveable room needs building regulations approval.",
      "If the work affects a wall you share with a neighbour, you must give them notice under the Party Wall Act.",
    ],
    check: ["Ask who will apply for building control approval.", INSURED, "Ask for a written contract with stage payments."],
    paperwork: ["A building control completion certificate"],
    sources: [S.ppLoft, S.partyWall],
  },
  {
    id: "extension", group: "Building work", label: "Extension", keywords: "extension kitchen extension rear side single storey",
    category: "builder", who: "A builder, often with an architect or designer",
    rule: "regs", ruleLabel: "Building regulations approval required",
    law: [
      "An extension needs building regulations approval, and may need planning permission too. Check with your council before you start.",
      "If you build on or near the boundary or work on a shared wall, you must give your neighbour notice under the Party Wall Act.",
    ],
    check: ["Ask who will handle building control and any planning application.", INSURED, "Ask for a written contract with stage payments."],
    paperwork: ["A building control completion certificate", "Any planning permission"],
    sources: [S.govNotify, S.partyWall],
  },
  {
    id: "stove", group: "Building work", label: "Wood burner or multi-fuel stove", keywords: "wood burner log burner stove multi fuel chimney flue",
    category: "other", who: "An installer registered with a competent person scheme, such as HETAS",
    rule: "regs", ruleLabel: "Building regulations apply",
    law: ["Fitting a wood burner or multi-fuel stove needs building regulations approval. A registered installer can certify it and tell the council. Otherwise you need to apply to building control."],
    check: ["Check the installer on the HETAS register.", INSURED],
    paperwork: ["A certificate of compliance for the stove and flue"],
    sources: [S.stove, S.hetas],
  },
  {
    id: "new-bathroom", group: "Plumbing", label: "New bathroom", keywords: "bathroom refit new bathroom shower room ensuite",
    category: "bathroom", who: "A bathroom fitter, plus a registered electrician for any electrics",
    rule: "regs", ruleLabel: "Building regulations can apply",
    law: [
      "New bathroom installations are on the government's list of work that can need building regulations approval, for example new drainage.",
      "Electrical work around baths and showers is notifiable under Part P. Any gas work, such as moving a boiler, must be done by a Gas Safe registered engineer.",
    ],
    check: ["Ask who will do the electrics and whether they're registered.", INSURED],
    paperwork: ["Electrical certificates for any electrical work", "Building regulations sign-off if needed"],
    sources: [S.govNotify, S.ppElectrics, S.hseHome],
  },
  {
    id: "plumbing", group: "Plumbing", label: "Leak, tap, toilet or sink", keywords: "leak tap toilet sink blocked dripping plumber",
    category: "plumber", who: "A plumber",
    rule: "none", ruleLabel: "No registration needed by law",
    law: ["Everyday plumbing doesn't need a registered trade by law. If the job involves your gas boiler, that part must be done by a Gas Safe registered engineer."],
    check: [INSURED, "Ask whether there's a call-out charge on top of the quote."],
    paperwork: ["A written quote or invoice"],
    sources: [S.hseWet],
  },
  {
    id: "decorating", group: "Other jobs", label: "Painting and decorating", keywords: "painter decorator painting wallpaper",
    category: "painter", who: "A painter and decorator", rule: "none", ruleLabel: "No registration needed by law",
    law: ["No registration is needed by law."], check: [INSURED, "Ask whether paint and materials are included."], paperwork: ["A written quote"], sources: [],
  },
  {
    id: "garden", group: "Other jobs", label: "Gardening, fencing or patio", keywords: "garden gardener fence fencing patio lawn hedge",
    category: "gardener", who: "A gardener or landscaper", rule: "none", ruleLabel: "No registration needed by law",
    law: ["No registration is needed by law. A fence or wall on the boundary may need notice under the Party Wall Act."],
    check: [INSURED, "Ask whether removing green waste is included."], paperwork: ["A written quote"], sources: [S.partyWall],
  },
  {
    id: "handyman", group: "Other jobs", label: "Odd jobs and flat-pack", keywords: "handyman odd jobs flat pack shelves tv mounting",
    category: "handyman", who: "A handyman", rule: "none", ruleLabel: "No registration needed by law",
    law: ["No registration is needed by law. Electrical or gas work isn't an odd job: it needs the right registered trade."],
    check: [INSURED], paperwork: ["A written quote"], sources: [],
  },
  {
    id: "removals", group: "Other jobs", label: "Man with a van (collections, deliveries, small moves)", keywords: "man with a van removals move delivery collection",
    category: "removals", who: "A man with a van", rule: "none", ruleLabel: "Insurance matters most",
    law: ["Anyone paid to carry your belongings should have hire and reward motor insurance. Goods in transit insurance covers your things if they're damaged on the way."],
    check: ["Ask what goods in transit cover they have and up to what value.", INSURED],
    paperwork: ["A written quote with the date, addresses and what's being moved"], sources: [],
  },
  {
    id: "mechanic", group: "Other jobs", label: "Mobile mechanic", keywords: "mobile mechanic car repair service brakes battery",
    category: "mobile-mechanic", who: "A mobile mechanic", rule: "none", ruleLabel: "Insurance matters most",
    law: ["A mechanic working on customers' cars should have motor trade insurance. MOTs can only be done at an approved test centre, not by a mobile mechanic."],
    check: ["Ask to see their motor trade insurance.", "Ask whether parts are included in the price."],
    paperwork: ["An invoice listing the parts and work"], sources: [],
  },
];

/** What TradeMigo checks, shown under every answer. */
export const TRADEMIGO_CHECKS: Partial<Record<TradeCategory, string>> = {
  "gas-engineer": "On TradeMigo, gas engineers must upload their Gas Safe registration before they can quote, and we check every trade's photo ID and insurance.",
  removals: "On TradeMigo, man with a van operators must have hire and reward and goods in transit insurance before they can quote, plus photo ID and public liability insurance.",
  "mobile-mechanic": "On TradeMigo, mobile mechanics must have motor trade insurance before they can quote, plus photo ID.",
};
export const DEFAULT_CHECK = "On TradeMigo, we check every trade's photo ID and insurance, plus qualifications where the work needs them. Profiles only show what we've checked.";

/** Jobs matching every word typed, searching the label, keywords and group. */
export function filterJobs(query: string, jobs: Job[] = JOBS): Job[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.length ? jobs.filter((j) => words.every((w) => `${j.label} ${j.keywords} ${j.group}`.toLowerCase().includes(w))) : jobs;
}
