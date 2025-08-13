import Link from "next/link";
import React from "react";

export default function MainNavBar() {
  return (
    <nav>
      <div className="flex gap-4 justify-center bg-blue-700 text-white p-4">
        <Link href="/" className="hover:text-gray-300">
          Home
        </Link>
        <Link href="/about" className="hover:text-gray-300">
          About
        </Link>
        <Link href="/contact" className="hover:text-gray-300">
          Contact
        </Link>
        <Link href="/faculty/artandsci" className="hover:text-gray-300">
          ArtAndScience
        </Link>
      </div>
    </nav>
  );
}
