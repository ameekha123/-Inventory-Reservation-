"use client";

import { useEffect, useState } from "react";

type Inventory = {
  totalStock: number;
  reservedStock: number;
};

type Reservation = {
  id: string;
};

export default function AnalyticsPage() {

  const [inventory, setInventory] =
    useState<Inventory[]>([]);

  const [reservations, setReservations] =
    useState<Reservation[]>([]);

  useEffect(() => {

    async function load() {

      const inventoryRes =
        await fetch(
          "/api/inventory"
        );

      const reservationRes =
        await fetch(
          "/api/reservations"
        );

      const inventoryData =
        await inventoryRes.json();

      const reservationData =
        await reservationRes.json();

      setInventory(
        inventoryData
      );

      setReservations(
        reservationData
      );
    }

    load();

  }, []);

  const totalStock =
    inventory.reduce(
      (
        total,
        item
      ) =>
        total +
        item.totalStock,
      0
    );

  const reserved =
    inventory.reduce(
      (
        total,
        item
      ) =>
        total +
        item.reservedStock,
      0
    );

  const available =
    totalStock -
    reserved;

  const usage =
    totalStock === 0
      ? 0
      : (
          reserved /
          totalStock
        ) *
        100;

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        📈 Analytics
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-zinc-900 rounded-3xl p-8">

          <p className="text-zinc-400">
            Total Stock
          </p>

          <h2 className="text-6xl font-bold mt-4">
            {totalStock}
          </h2>

        </div>

        <div className="bg-zinc-900 rounded-3xl p-8">

          <p className="text-zinc-400">
            Reserved
          </p>

          <h2 className="text-6xl text-green-400 font-bold mt-4">
            {reserved}
          </h2>

        </div>

        <div className="bg-zinc-900 rounded-3xl p-8">

          <p className="text-zinc-400">
            Available
          </p>

          <h2 className="text-6xl text-blue-400 font-bold mt-4">
            {available}
          </h2>

        </div>

      </div>

      <div
        className="
        mt-10
        bg-zinc-900
        rounded-3xl
        p-8
        "
      >

        <h2 className="text-3xl mb-6">
          Reservation Usage
        </h2>

        <div
          className="
          bg-zinc-800
          h-8
          rounded-full
          overflow-hidden
          "
        >

          <div
            className="
            bg-linear-to-r
            from-green-500
            to-blue-500
            h-full
            rounded-full
            transition-all
            duration-700
            "
            style={{
              width:
                `${usage}%`,
            }}
          />

        </div>

        <p className="text-4xl mt-5">

          {usage.toFixed(1)}%

        </p>

      </div>

      <div
        className="
        mt-10
        bg-zinc-900
        rounded-3xl
        p-8
        "
      >

        <h2 className="text-3xl mb-4">

          Total Reservations

        </h2>

        <div
          className="
          text-6xl
          font-bold
          text-purple-400
          "
        >

          {reservations.length}

        </div>

      </div>

    </div>
  );
}