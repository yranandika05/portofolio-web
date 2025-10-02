import React from "react";
import { site } from "../mock";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-8 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-neutral-600">© {year} {site.name}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600">
          <span>{site.location}</span>
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
        </div>
      </div>
    </footer>
  );
}
