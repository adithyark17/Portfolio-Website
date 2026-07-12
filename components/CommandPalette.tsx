"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { facets, site } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";

export const OPEN_PALETTE_EVENT = "open-palette";

type Item = {
  id: string;
  group: "facets" | "actions";
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
};

/**
 * Subsequence match on the label ("stg" → "stage") or substring match on
 * keywords ("cv" → resume) — loose enough to be forgiving, tight enough
 * that unrelated rows don't survive the filter.
 */
function matches(query: string, label: string, keywords: string) {
  const q = query.trim().toLowerCase();
  if (q.length === 0) return true;
  if (keywords.toLowerCase().includes(q)) return true;
  const t = label.toLowerCase();
  let i = 0;
  for (const ch of t) {
    if (ch === q[i]) i++;
    if (i === q.length) return true;
  }
  return false;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const items: Item[] = useMemo(() => {
    const facetItems: Item[] = facets.map((f) => ({
      id: f.id,
      group: "facets",
      label: f.command,
      hint: f.path,
      keywords: f.id,
      run: () => scrollToId(f.id),
    }));
    const go = (url: string) => () => window.open(url, "_blank", "noopener");
    const actionItems: Item[] = [
      {
        id: "contact",
        group: "actions",
        label: "let's build →",
        hint: "contact",
        keywords: "contact hire email footer build together",
        run: () => scrollToId("contact"),
      },
      {
        id: "resume",
        group: "actions",
        label: "resume ↓",
        hint: "pdf",
        keywords: "resume cv download",
        run: go(site.resume),
      },
      {
        id: "email",
        group: "actions",
        label: "email ↗",
        hint: site.email,
        keywords: "email mail contact",
        run: () => {
          window.location.href = `mailto:${site.email}`;
        },
      },
      {
        id: "github",
        group: "actions",
        label: "github ↗",
        hint: "adithyark17",
        keywords: "github code repos",
        run: go(site.github),
      },
      {
        id: "linkedin",
        group: "actions",
        label: "linkedin ↗",
        hint: "profile",
        keywords: "linkedin profile network",
        run: go(site.linkedin),
      },
    ];
    return [...facetItems, ...actionItems];
  }, []);

  const filtered = useMemo(
    () => items.filter((it) => matches(query, it.label, it.keywords)),
    [items, query]
  );

  /* Global shortcuts + custom open event */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  /* Open/close side effects: reset state, focus input, restore focus */
  useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement as HTMLElement;
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      lastFocused.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const runItem = (item: Item) => {
    close();
    // let the dialog unmount before scrolling so focus lands cleanly
    requestAnimationFrame(() => item.run());
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[active];
      if (item) runItem(item);
    } else if (e.key === "Tab") {
      // trap focus: the input is the only tab stop inside the dialog
      e.preventDefault();
    }
  };

  if (!open) return null;

  const groups: { name: string; items: Item[] }[] = [
    { name: "facets", items: filtered.filter((i) => i.group === "facets") },
    { name: "actions", items: filtered.filter((i) => i.group === "actions") },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-bg/70 backdrop-blur-[2px]"
      onPointerDown={(e) => {
        if (!panelRef.current?.contains(e.target as Node)) close();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
        className="mx-auto flex h-dvh w-full flex-col overflow-hidden border-hairline-strong bg-elev sm:mt-[14vh] sm:h-auto sm:max-h-[60vh] sm:max-w-xl sm:rounded-[14px] sm:border"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4">
          <span className="font-mono text-signal" aria-hidden="true">
            &gt;
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="jump anywhere…"
            aria-label="Search commands"
            className="h-14 w-full bg-transparent font-mono text-sm text-ink placeholder:text-mute focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            onClick={close}
            aria-label="Close palette"
            className="label rounded border border-hairline px-2 py-1 hover:border-hairline-strong"
          >
            esc
          </button>
        </div>

        <div className="overflow-y-auto py-2" role="listbox" aria-label="Commands">
          {filtered.length === 0 && (
            <p className="px-5 py-6 font-mono text-sm text-mute">
              // nothing matches — try &quot;build&quot; or &quot;email&quot;
            </p>
          )}
          {groups.map(
            (g) =>
              g.items.length > 0 && (
                <div key={g.name}>
                  <p className="label px-5 pb-1 pt-3">// {g.name}</p>
                  {g.items.map((item) => {
                    const idx = filtered.indexOf(item);
                    const isActive = idx === active;
                    return (
                      <button
                        key={item.id}
                        role="option"
                        aria-selected={isActive}
                        onClick={() => runItem(item)}
                        onPointerMove={() => setActive(idx)}
                        className={`flex w-full items-center justify-between px-5 py-3 text-left font-mono text-sm transition-colors ${
                          isActive
                            ? "bg-wash text-ink shadow-[inset_2px_0_0_0_var(--signal)]"
                            : "text-dim"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-mute">{item.hint}</span>
                      </button>
                    );
                  })}
                </div>
              )
          )}
        </div>

        <div className="hidden items-center gap-4 border-t border-hairline px-5 py-2.5 sm:flex">
          <span className="label">↑↓ move</span>
          <span className="label">↵ run</span>
          <span className="label">esc close</span>
        </div>
      </div>
    </div>
  );
}

export function openPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
