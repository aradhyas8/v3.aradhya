"use client";

import { useEffect, useState } from "react";

export default function PresentationSwitch() {
  const [sketch, setSketch] = useState(false);
  useEffect(() => {
    const sync = () => setSketch(document.documentElement.dataset.view === "sketch");
    sync();
    addEventListener("presentationchange", sync);
    return () => removeEventListener("presentationchange", sync);
  }, []);

  function select(next: boolean) {
    // Keep the reader's current section at the same viewport offset as layout changes.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section, main > header"));
    const anchor = sections.find(el => el.getBoundingClientRect().bottom > 100);
    const offset = anchor?.getBoundingClientRect().top;
    const view = next ? "sketch" : "studio";
    document.documentElement.dataset.view = view;
    setSketch(next);
    try { localStorage.setItem("portfolio-view", view); } catch { /* Storage can be disabled. */ }
    const url = new URL(location.href);
    url.searchParams.set("view", view);
    history.replaceState(history.state, "", url);
    dispatchEvent(new Event("presentationchange"));
    requestAnimationFrame(() => {
      if (anchor && offset !== undefined) {
        scrollBy({ top: anchor.getBoundingClientRect().top - offset, behavior: "instant" });
      }
    });
  }

  return (
    <button
      className="presentation-switch"
      type="button"
      aria-label="Handwritten presentation"
      aria-pressed={sketch}
      onClick={() => select(!sketch)}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {sketch ? <><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h16M10 9v11M13 13h4M13 16h4"/></> : <><path d="m5 15 10-10a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/><path d="m13 7 3 3M4 22c5-2 9 1 15-1"/></>}
      </svg>
      <span className="presentation-hint" aria-hidden="true">{sketch ? "Classic view" : "Handwritten view"}</span>
    </button>
  );
}
