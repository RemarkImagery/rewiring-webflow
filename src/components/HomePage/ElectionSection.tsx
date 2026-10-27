"use client";

import React, { useId } from "react";
import { ELECTION_FONT, PARTIES, useElectionFont } from "./electionFont";

interface ElectionSectionProps {
  heading?: string;
  text?: string;
  pageUrl?: string;
  partyLabel?: string;
  partyText?: string;
  userLabel?: string;
  userText?: string;
  topicLabel?: string;
  topicText?: string;
  questionsText?: string;
  downloadsText?: string;
  promoter?: string;
}


export default function ElectionSection(props: ElectionSectionProps) {
  const {
    heading = "Party energy policies, side by side",
    text = "What each party has announced on power bills, solar, EVs, fuel and energy for the 7 November election. These are summaries only, and we do not endorse any party. Please read each party's official policies too.",
    pageUrl = "https://pages.rewiring.nz/election",
    partyLabel = "By party",
    partyText = "Everything one party has announced, on one page.",
    userLabel = "Who it's for",
    userText = "Households, renters, businesses, farms and communities.",
    topicLabel = "By topic",
    topicText = "Power bills, solar, EVs, gas and more, party by party.",
    questionsText = "Questions to ask your candidate",
    downloadsText = "Download and print the sheets",
    promoter = "Authorised by Mike Casey, Rewiring Aotearoa, 90 Rush Lane, Mt Pisa.",
  } = props;

  useElectionFont();
  const uid = useId().replace(/:/g, "");
  const ink = "#1F2727";
  const base = pageUrl.replace(/[?#].*$/, "");
  const ways: [string, string, string][] = [
    [partyLabel, partyText, `${base}?view=party`],
    [userLabel, userText, `${base}?view=user`],
    [topicLabel, topicText, `${base}?view=issue`],
  ];

  return (
    <section className={`els-${uid}`}>
      <style>{`
        .els-${uid} {
          font-family: 'Rubik', sans-serif;
          background: #FFF9EF;
          color: ${ink};
          border-top: 3px solid ${ink};
          border-bottom: 3px solid ${ink};
          padding: clamp(48px, 7vw, 96px) 24px;
        }
        .els-inner-${uid} { width: min(1240px, 100%); margin: 0 auto; }
        .els-top-${uid} {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 24px 48px;
          align-items: end;
        }
        .els-h-${uid} {
          font-family: ${ELECTION_FONT};
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(2.6rem, 7vw, 6rem);
          line-height: 0.92;
          margin: 0;
        }
        .els-text-${uid} { font-size: clamp(1rem, 1.4vw, 1.15rem); line-height: 1.55; margin: 0; }
        .els-parties-${uid} {
          display: flex; flex-wrap: wrap; gap: 8px;
          list-style: none; margin: 28px 0 0; padding: 0;
        }
        .els-parties-${uid} li {
          font-family: ${ELECTION_FONT};
          text-transform: uppercase; font-size: 1.15rem; line-height: 1;
          padding: 9px 14px 7px; border: 2px solid var(--c); color: var(--c);
          background: #fff; border-radius: 999px;
        }
        .els-ways-${uid} {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 36px;
        }
        .els-way-${uid} {
          display: flex; flex-direction: column; gap: 8px;
          background: #fff; color: ${ink}; text-decoration: none;
          border: 3px solid ${ink}; border-radius: 14px;
          box-shadow: 5px 5px 0 ${ink};
          padding: 22px 24px;
          transition: background 0.2s;
        }
        .els-way-${uid}:hover { background: #F5B731; }
        .els-way-${uid} strong {
          font-family: ${ELECTION_FONT};
          font-weight: 400; text-transform: uppercase;
          font-size: clamp(1.6rem, 2.4vw, 2.2rem); line-height: 1;
        }
        .els-way-${uid} span { line-height: 1.45; }
        .els-way-${uid} em { font-style: normal; font-weight: 700; margin-top: auto; padding-top: 6px; }
        .els-foot-${uid} {
          display: flex; flex-wrap: wrap; align-items: center;
          gap: 12px 28px; margin-top: 30px;
        }
        .els-foot-${uid} a { font-weight: 700; color: ${ink}; text-underline-offset: 3px; }
        .els-promoter-${uid} { font-size: 12px; opacity: 0.75; margin: 0 0 0 auto; }
        @media (max-width: 860px) {
          .els-top-${uid}, .els-ways-${uid} { grid-template-columns: 1fr; }
          .els-promoter-${uid} { margin: 0; }
        }
      `}</style>
      <div className={`els-inner-${uid}`}>
        <div className={`els-top-${uid}`}>
          <h2 className={`els-h-${uid}`}>{heading}</h2>
          <p className={`els-text-${uid}`}>{text}</p>
        </div>
        <ul className={`els-parties-${uid}`} aria-label="Parties compared">
          {PARTIES.map(([name, colour]) => (
            <li key={name} style={{ ["--c" as any]: colour }}>
              {name}
            </li>
          ))}
        </ul>
        <div className={`els-ways-${uid}`}>
          {ways.map(([label, body, href]) => (
            <a key={label} href={href} className={`els-way-${uid}`}>
              <strong>{label}</strong>
              <span>{body}</span>
              <em>See the policies →</em>
            </a>
          ))}
        </div>
        <div className={`els-foot-${uid}`}>
          {questionsText && <a href={`${base}#questions`}>{questionsText}</a>}
          {downloadsText && <a href={`${base}#downloads`}>{downloadsText}</a>}
          {promoter && <p className={`els-promoter-${uid}`}>{promoter}</p>}
        </div>
      </div>
    </section>
  );
}
