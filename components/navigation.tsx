"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation } from "../lib/site";

export function MainNavigation() {
  const path = usePathname().replace(/\/$/, "");
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <div className="navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && expanded) {
        setExpanded(false);
        toggle.current?.focus();
      }
    }}>
      <button className="menu-toggle" ref={toggle} type="button" aria-controls="primary-navigation"
        aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        {expanded ? "Close" : "Menu"} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      <nav id="primary-navigation" aria-label="Primary" data-expanded={expanded}>
        {navigation.map(({ href, label }) => {
          const target = href.slice(0, -1);
          const current = path === target;
          const section = current || path.startsWith(href);
          return <a key={href} href={href} aria-current={current ? "page" : undefined}
            data-section={section} onClick={() => setExpanded(false)}>{label}</a>;
        })}
      </nav>
    </div>
  );
}
