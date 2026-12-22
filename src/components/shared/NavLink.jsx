"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { Suspense } from "react";

const NavLinkInner = ({ href, className = "", children }) => {
  const pathName = usePathname();
  const isActive = href === pathName;

  return (
    <div>
      <Link
        href={href}
        className={`${isActive ? "border-b-2 border-b-purple-500" : ""} ${className}`}
      >
        {children}
      </Link>
    </div>
  );
};

const NavLink = ({ href, className = "", children }) => {
  return (
    <Suspense
      fallback={
        <div>
          <Link href={href} className={className}>
            {children}
          </Link>
        </div>
      }
    >
      <NavLinkInner href={href} className={className}>
        {children}
      </NavLinkInner>
    </Suspense>
  );
};

export default NavLink;