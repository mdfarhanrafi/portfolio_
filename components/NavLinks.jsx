"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { use } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const NavLinks = ({ containerstyle }) => {
  const pathname = usePathname();
  return (
    <ul className={containerstyle}>
      {links.map((link) => {
        const isActive = pathname === link.href;
        const charlength = link.name.length;
        const linewidth = charlength > 5 ? "after:w-[120%]" : "after:w-[60%]";
        return (
          <Link
            href={link.href}
            key={link.name}
            className={`relative text-lg uppercase text-white ${
              isActive &&
              `after:content-[''] after:block after:absolute after:left-0 after:top-1/2 ${linewidth} after:h-[4px] after:bg-accent after:-translate-y-1/2 after:z-0`
            }`}
          >
            <span className="relative z-10">{link.name}</span>
          </Link>
        );
      })}
    </ul>
  );
};

export default NavLinks;
