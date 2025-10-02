import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Github, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import { site } from "../mock";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const location = useLocation();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-white text-sm">
            YK
          </span>
          <span className="sr-only">{site.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-neutral-900 ${
                  isActive || location.pathname === n.to
                    ? "text-neutral-900"
                    : "text-neutral-500"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-md hover:bg-neutral-100"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-md hover:bg-neutral-100"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <div className="md:hidden">
            <Button asChild variant="secondary" className="h-9">
              <Link to="/contact">Contact</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
