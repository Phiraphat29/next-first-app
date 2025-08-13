import Link from "next/link";
import React from "react";

export default function FacNavBar() {
  return (
    <nav>
      <div className="flex gap-4 justify-center bg-blue-700 text-white p-4">
        <Link href="/faculty/artandsci" className="hover:text-gray-300">
          ArtAndScience
        </Link>
        <Link href="/faculty/business" className="hover:text-gray-300">
          Business
        </Link>
        <Link href="/faculty/engineer" className="hover:text-gray-300">
          Engineering
        </Link>
        <Link href="/faculty/law" className="hover:text-gray-300">
          Law
        </Link>
      </div>
    </nav>
  );
}
