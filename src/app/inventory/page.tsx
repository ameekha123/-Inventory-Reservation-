"use client";

import { useEffect, useState } from "react";

type Inventory = {
  id: string;
  totalStock: number;
  reservedStock: number;

  product: {
    name: string;
  };

  warehouse: {
    name: string;
  };
};

export default function InventoryPage() {
  const [inventory, setInventory] =
    useState<Inventory[]>([]);

  async function loadInventory() {
    const res =
      await fetch("/api/inventory");

    const data =
      await res.json();

    setInventory(data);
  }

  async function reserve(
  inventoryId: string
) {
  try {

    const res =
      await fetch(
        "/api/reservations",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            inventoryId,
            quantity: 1,
          }),
        }
      );

    const data =
      await res.json();

    console.log(data);

    if (!res.ok) {

      alert(
        data.error ||
        "Reservation failed"
      );

      return;
    }

    alert(
      "Reserved Successfully ✅"
    );

    await loadInventory();

  } catch (error) {

    console.log(error);

    alert(
      "Server Error"
    );

  }
}
  useEffect(() => {
  async function fetchData() {
    await loadInventory();
  }

  fetchData();

}, []);

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        📦 Inventory
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {inventory.map((item) => (

          <div
            key={item.id}
            className="
            bg-zinc-900
            rounded-3xl
            p-8
            shadow-lg
            hover:scale-[1.02]
            transition
            "
          >

            <h2 className="text-3xl mb-4">

              {item.product.name}

            </h2>

            <p className="text-zinc-400">
              Warehouse:
              {" "}
              {item.warehouse.name}
            </p>

            <div className="mt-6">

              <div>
                Total:
                {" "}
                {item.totalStock}
              </div>

              <div>
                Reserved:
                {" "}
                {item.reservedStock}
              </div>

              <div>
                Available:
                {" "}
                {
                  item.totalStock -
                  item.reservedStock
                }
              </div>

            </div>

            <button
              onClick={() =>
                reserve(item.id)
              }
              className="
              mt-8
              w-full
              bg-blue-600
              hover:bg-blue-500
              p-4
              rounded-xl
              font-bold
              "
            >
              Reserve 1 Item
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}