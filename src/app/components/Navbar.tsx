"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-zinc-950 text-white p-5 flex justify-between items-center shadow-lg">

      <h1 className="text-2xl font-bold">
        StockReserve
      </h1>

      <div className="flex gap-8">

        <Link href="/">
          Dashboard
        </Link>

        <Link href="/inventory">
          Inventory
        </Link>

        <Link href="/reservations">
          Reservations
        </Link>

        <Link href="/analytics">
          Analytics
        </Link>

      </div>

    </nav>
  );
}