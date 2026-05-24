// import Navbar from "../components/Navbar";

// export default function Reservations(){

// return(

// <div className="min-h-screen bg-black text-white">

// <Navbar/>

// <div className="p-10">

// <h1 className="text-5xl mb-5">

// 🛒 Reservations

// </h1>

// <p>
// Reservation history appears here.
// </p>

// </div>

// </div>

// );

// }
"use client";

import { useEffect, useState } from "react";

type Reservation = {
  id: string;
  quantity: number;
  status: string;

  inventory: {
    product: {
      name: string;
    };

    warehouse: {
      name: string;
    };
  };
};

export default function ReservationsPage() {

  const [data, setData] =
    useState<Reservation[]>([]);

  async function loadReservations() {

    const res =
      await fetch(
        "/api/reservations"
      );

    const result =
      await res.json();

    setData(result);
  }

  useEffect(() => {

    async function fetchData() {
      await loadReservations();
    }

    fetchData();

  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl mb-10">
        🛒 Reservations
      </h1>

      {data.length === 0 ? (

        <div className="text-zinc-400">

          No reservations yet

        </div>

      ) : (

        <div className="space-y-6">

          {data.map((r) => (

            <div
              key={r.id}
              className="
              bg-zinc-900
              rounded-2xl
              p-6
              "
            >

              <h2 className="text-2xl">

                {
                  r.inventory.product
                    .name
                }

              </h2>

              <p>

                Warehouse:
                {" "}
                {
                  r.inventory
                    .warehouse
                    .name
                }

              </p>

              <p>

                Quantity:
                {" "}
                {r.quantity}

              </p>

              <div
                className="
                inline-block
                mt-4
                px-4
                py-2
                rounded-full
                bg-green-600
                "
              >
                {r.status}
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}