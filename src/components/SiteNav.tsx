import { Link } from "@tanstack/react-router";
import { Leaf, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/chat", label: "AI Chat" },
  { to: "/mood", label: "Mood Check" },
  { to: "/wellness", label: "Wellness" },
  { to: "/history", label: "Mood History" },
  { to: "/support", label: "Support" },
  { to: "/about", label: "About" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Leaf className="size-5" />
          </span>
          <span className="hidden sm:inline">Mindful Campus</span>
        </Link>

        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "bg-primary/15 text-foreground font-medium" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/profile"
            aria-label="Profile and privacy settings"
            className="ml-2 flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-primary"
            activeProps={{ className: "text-primary border-primary/40" }}
          >
            <UserRound className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          className="ml-auto flex size-9 items-center justify-center rounded-full border border-border bg-card lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-border/60 bg-background/95 px-4 pb-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2 pt-3">
            {[...LINKS, { to: "/profile", label: "Profile & Privacy" } as const].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl bg-muted/60 px-3 py-2 text-sm"
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "bg-primary/15 font-medium" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
