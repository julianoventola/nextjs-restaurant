"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import classes from "./navlink.module.css";

function Navlink({ href, children }: { href: string, children: React.ReactNode }) {
  const path = usePathname()
  return (
    <Link href={href} className={path.startsWith(href) ? classes.active : ""}>
      {children}
    </Link>
  );
}

export default Navlink;