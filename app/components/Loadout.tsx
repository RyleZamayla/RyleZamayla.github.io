import type { ReactNode } from "react";
import { profile } from "../content/profile.ts";

/* Simple line icons, drawn on a 24 x 24 grid in the same weight as the rest of the interface. */
const icons: Record<string, ReactNode> = {
  moto: (
    <>
      <circle cx="5" cy="16.5" r="3" />
      <circle cx="19" cy="16.5" r="3" />
      <path d="M5 16.5 8 11h3.5l1.5 2.5h3" />
      <path d="M8.5 11 7.5 9h4.5a3 3 0 0 1 3 2.2l.3 1" />
      <rect x="9.5" y="13.5" width="4" height="3" rx="0.8" />
      <path d="M19 16.5 16 8.5h2.5" />
    </>
  ),
  pc: (
    <>
      <rect x="2.5" y="4" width="13" height="10" rx="1.5" />
      <path d="M7 18h4M9 14v4" />
      <rect x="17.5" y="4" width="4" height="15" rx="1" />
      <path d="M19.5 7.5v.01M19.5 10.5v.01" />
    </>
  ),
  badminton: (
    <>
      <path d="M9.5 15.5h5v1.5a2.5 2.5 0 0 1-5 0z" />
      <path d="M9.5 15.5 7 4h10l-2.5 11.5" />
      <path d="M12 4v11.5M9.6 4l1.2 11.5M14.4 4l-1.2 11.5" />
    </>
  ),
  pickleball: (
    <>
      <rect x="4" y="2.5" width="11" height="12" rx="4.5" />
      <path d="M9.5 14.5v2.5" />
      <rect x="8" y="17" width="3" height="4.5" rx="1" />
      <circle cx="18.5" cy="17.5" r="2.5" />
    </>
  ),
  tabletennis: (
    <>
      <circle cx="9.5" cy="9.5" r="6.5" fill="currentColor" fillOpacity="0.18" />
      <path d="m14.2 14.2 5.3 5.3" strokeWidth="2.6" />
      <circle cx="19" cy="4.5" r="1.8" />
    </>
  ),
  chess: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <path d="M10 9h4l1.2 7.5H8.8z" />
      <path d="M7 20.5h10M8.2 16.5h7.6" />
    </>
  ),
};

const items = [
  { name: "Motorcycles", note: "Teardown to build", icon: "moto" },
  { name: "PC setups", note: "Configured, tuned", icon: "pc" },
  { name: "Badminton", note: "Smash and clear", icon: "badminton" },
  { name: "Pickleball", note: "Dink and drive", icon: "pickleball" },
  { name: "Table tennis", note: "Spin cycle", icon: "tabletennis" },
  { name: "Chess", note: "The long game", icon: "chess" },
];

/** Off the clock: the things I do when I'm not shipping code. */
export function Loadout() {
  const status = profile.character.find((c) => c.label === "Status")?.value ?? "";
  return (
    <div className="loadout">
      <ul className="loadout__grid" aria-label="Hobbies">
        {items.map((it) => (
          <li key={it.name} className="slot">
            <span className="slot__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {icons[it.icon]}
              </svg>
            </span>
            <span className="slot__text">
              <b>{it.name}</b>
              <small>{it.note}</small>
            </span>
          </li>
        ))}
      </ul>
      <p className="status">
        <span className="status__dot" aria-hidden="true" />
        <span>
          <b>Status</b> {status}
        </span>
      </p>
    </div>
  );
}
