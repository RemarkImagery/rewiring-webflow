"use client";

import React, { useId } from "react";
import { ELECTION_FONT, PARTIES, useElectionFont } from "./electionFont";

interface ElectionCtaCardProps {
  heading?: string;
  text?: string;
  ctaText?: string;
  ctaUrl?: string;
  secondaryText?: string;
  secondaryUrl?: string;
  showParties?: boolean;
  promoter?: string;
}


export default function ElectionCtaCard(props: ElectionCtaCardProps) {
  const {
    heading = "Party energy policies, side by side",
    text = "What each party has announced on power bills, solar, EVs, fuel and energy for the 7 November election. Summaries only. We do not endorse any party.",
    ctaText = "Compare the parties",
    ctaUrl = "https://pages.rewiring.nz/election",
    secondaryText = "Questions to ask your candidate",
    secondaryUrl = "https://pages.rewiring.nz/election#questions",
    showParties = true,
    promoter = "Authorised by Mike Casey, Rewiring Aotearoa, 90 Rush Lane, Mt Pisa.",
  } = props;

  useElectionFont();
  const uid = useId().replace(/:/g, "");
  const ink = "#1F2727";

  return (
    <section className={`elc-wrap-${uid}`}>
      <style>{`
        .elc-wrap-${uid} {
          font-family: 'Rubik', sans-serif;
          padding: 24px;
          display: flex;
          justify-content: center;
        }
        .elc-card-${uid} {
          width: min(1100px, 100%);
          background: #FFF9EF;
          color: ${ink};
          border: 3px solid ${ink};
          border-radius: 14px;
          box-shadow: 6px 6px 0 ${ink};
          padding: clamp(26px, 4.5vw, 52px);
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 28px 40px;
          align-items: center;
        }
        .elc-heading-${uid} {
          font-family: ${ELECTION_FONT};
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(2.1rem, 5vw, 4rem);
          line-height: 0.95;
          letter-spacing: 0.005em;
          margin: 0;
        }
        .elc-text-${uid} {
          font-size: clamp(1rem, 1.4vw, 1.12rem);
          line-height: 1.55;
          max-width: 34em;
          margin: 16px 0 24px;
        }
        .elc-row-${uid} {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px 20px;
        }
        .elc-cta-${uid} {
          display: inline-block;
          font-weight: 700;
          font-size: 16px;
          padding: 13px 28px;
          text-decoration: none;
          background: ${ink};
          color: #FFF9EF;
          border: 2px solid ${ink};
          border-radius: 999px;
          transition: background 0.2s, color 0.2s;
        }
        .elc-cta-${uid}:hover { background: #F5B731; color: ${ink}; }
        .elc-link-${uid} {
          font-weight: 700;
          color: ${ink};
          text-underline-offset: 3px;
        }
        .elc-parties-${uid} {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-start;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .elc-parties-${uid} li {
          font-family: ${ELECTION_FONT};
          text-transform: uppercase;
          font-size: 1.15rem;
          line-height: 1;
          padding: 9px 14px 7px;
          border: 2px solid var(--c);
          color: var(--c);
          background: #fff;
          border-radius: 999px;
        }
        .elc-promoter-${uid} {
          grid-column: 1 / -1;
          font-size: 12px;
          margin: 0;
          opacity: 0.75;
        }
        @media (max-width: 820px) {
          .elc-card-${uid} { grid-template-columns: 1fr; box-shadow: 4px 4px 0 ${ink}; }
          .elc-parties-${uid} li { font-size: 1rem; }
        }
      `}</style>
      <div className={`elc-card-${uid}`}>
        <div>
          <h2 className={`elc-heading-${uid}`}>{heading}</h2>
          <p className={`elc-text-${uid}`}>{text}</p>
          <div className={`elc-row-${uid}`}>
            <a href={ctaUrl} className={`elc-cta-${uid}`}>
              {ctaText} →
            </a>
            {secondaryText && secondaryUrl && (
              <a href={secondaryUrl} className={`elc-link-${uid}`}>
                {secondaryText}
              </a>
            )}
          </div>
        </div>
        {showParties && (
          <ul className={`elc-parties-${uid}`} aria-label="Parties compared">
            {PARTIES.map(([name, colour]) => (
              <li key={name} style={{ ["--c" as any]: colour }}>
                {name}
              </li>
            ))}
          </ul>
        )}
        {promoter && <p className={`elc-promoter-${uid}`}>{promoter}</p>}
      </div>
    </section>
  );
}
