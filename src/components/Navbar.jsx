"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = (
    <>
      <Link href="/" onClick={() => setIsMenuOpen(false)}>
        Home
      </Link>
      <Link href="/tasks" onClick={() => setIsMenuOpen(false)}>
        Tasks
      </Link>
    </>
  );

  return (
    <nav className="w-full border-b border-default-200 bg-background shadow-sm">
      <div className="flex h-16 items-center justify-between px-4">
        {/* Start */}
        <div className="flex items-center gap-4">
          <Button
            isIconOnly
            variant="ghost"
            className="lg:hidden"
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </Button>

          <Link href="/" className="text-xl font-bold">
            daisyUI
          </Link>
        </div>

        {/* Center */}
        <div className="hidden items-center gap-6 lg:flex">{links}</div>

        {/* End */}
        <div className="flex items-center">
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="flex flex-col gap-4 border-t border-default-200 p-4 lg:hidden">
          {links}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
