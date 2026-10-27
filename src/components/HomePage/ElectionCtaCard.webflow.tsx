import ElectionCtaCard from "./ElectionCtaCard";
import { props } from "@webflow/data-types";
import { declareComponent } from "@webflow/react";

export default declareComponent(ElectionCtaCard, {
  name: "Election CTA Card",
  description: "Home page box linking to the party energy policies comparison at pages.rewiring.nz/election.",
  group: "Home Page",
  props: {
    heading: props.Text({ name: "Heading", defaultValue: "Party energy policies, side by side", group: "Content" }),
    text: props.Text({
      name: "Text",
      defaultValue:
        "What each party has announced on power bills, solar, EVs, fuel and energy for the 7 November election. Summaries only. We do not endorse any party.",
      group: "Content",
    }),
    ctaText: props.Text({ name: "Button label", defaultValue: "Compare the parties", group: "Content" }),
    ctaUrl: props.Text({ name: "Button URL", defaultValue: "https://pages.rewiring.nz/election", group: "Content" }),
    secondaryText: props.Text({ name: "Second link label", defaultValue: "Questions to ask your candidate", group: "Content" }),
    secondaryUrl: props.Text({
      name: "Second link URL",
      defaultValue: "https://pages.rewiring.nz/election#questions",
      group: "Content",
    }),
    showParties: props.Boolean({ name: "Show party chips", defaultValue: true, group: "Content" }),
    // Election advertising: keep the promoter statement unless Rewiring decides otherwise.
    promoter: props.Text({
      name: "Promoter statement",
      defaultValue: "Authorised by Mike Casey, Rewiring Aotearoa, 90 Rush Lane, Mt Pisa.",
      group: "Content",
    }),
  },
});
