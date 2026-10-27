import ElectionSection from "./ElectionSection";
import { props } from "@webflow/data-types";
import { declareComponent } from "@webflow/react";

export default declareComponent(ElectionSection, {
  name: "Election Section",
  description: "Full-width section: party energy policies, with three ways into pages.rewiring.nz/election.",
  group: "Home Page",
  props: {
    heading: props.Text({ name: "Heading", defaultValue: "Party energy policies, side by side", group: "Content" }),
    text: props.Text({
      name: "Text",
      defaultValue:
        "What each party has announced on power bills, solar, EVs, fuel and energy for the 7 November election. These are summaries only, and we do not endorse any party. Please read each party's official policies too.",
      group: "Content",
    }),
    pageUrl: props.Text({ name: "Page URL", defaultValue: "https://pages.rewiring.nz/election", group: "Content" }),
    partyLabel: props.Text({ name: "Card 1 title", defaultValue: "By party", group: "Cards" }),
    partyText: props.Text({ name: "Card 1 text", defaultValue: "Everything one party has announced, on one page.", group: "Cards" }),
    userLabel: props.Text({ name: "Card 2 title", defaultValue: "Who it's for", group: "Cards" }),
    userText: props.Text({ name: "Card 2 text", defaultValue: "Households, renters, businesses, farms and communities.", group: "Cards" }),
    topicLabel: props.Text({ name: "Card 3 title", defaultValue: "By topic", group: "Cards" }),
    topicText: props.Text({ name: "Card 3 text", defaultValue: "Power bills, solar, EVs, gas and more, party by party.", group: "Cards" }),
    questionsText: props.Text({ name: "Questions link label", defaultValue: "Questions to ask your candidate", group: "Links" }),
    downloadsText: props.Text({ name: "Downloads link label", defaultValue: "Download and print the sheets", group: "Links" }),
    // Election advertising: keep the promoter statement unless Rewiring decides otherwise.
    promoter: props.Text({
      name: "Promoter statement",
      defaultValue: "Authorised by Mike Casey, Rewiring Aotearoa, 90 Rush Lane, Mt Pisa.",
      group: "Content",
    }),
  },
});
