// import Navbar from "./components/Navbar";
// import StatsCard from "./components/StatsCard";

// export default function Home() {
//   return (
//     <div className="min-h-screen bg-zinc-950 text-white">

//       <Navbar />

//       <div className="p-10">

//         {/* Header */}

//         <div className="mb-12">

//           <h1 className="text-6xl font-bold mb-4">
//             Inventory Reservation Dashboard
//           </h1>

//           <p className="text-zinc-400 text-lg">
//             Track stock availability, monitor reservations,
//             and manage warehouses in real time.
//           </p>

//         </div>

//         {/* Stats */}

//         <div className="grid md:grid-cols-3 gap-6">

//           <StatsCard
//             title="Products"
//             value={2}
//             color="bg-gradient-to-r from-blue-600 to-blue-500"
//           />

//           <StatsCard
//             title="Reservations"
//             value={1}
//             color="bg-gradient-to-r from-green-600 to-green-500"
//           />

//           <StatsCard
//             title="Warehouses"
//             value={2}
//             color="bg-gradient-to-r from-purple-600 to-pink-600"
//           />

//         </div>

//       </div>

//     </div>
//   );
// }
"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import StatsCard from "./components/StatsCard";

export default function Home() {

  const [products, setProducts] =
    useState(0);

  const [warehouses, setWarehouses] =
    useState(0);

  const [reservations, setReservations] =
    useState(0);

  useEffect(() => {

    async function loadData() {

      const productRes =
        await fetch(
          "/api/products"
        );

      const warehouseRes =
        await fetch(
          "/api/warehouses"
        );

      const reservationRes =
        await fetch(
          "/api/reservations"
        );

      const productData =
        await productRes.json();

      const warehouseData =
        await warehouseRes.json();

      const reservationData =
        await reservationRes.json();

      setProducts(
        productData.length
      );

      setWarehouses(
        warehouseData.length
      );

      setReservations(
        reservationData.length
      );
    }

    loadData();

  }, []);

  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      <Navbar />

      <div className="p-10">

        <h1 className="text-6xl font-bold mb-4">

          Inventory Reservation Dashboard

        </h1>

        <p className="text-zinc-400 mb-10">

          Live data connected to Supabase

        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <StatsCard
            title="Products"
            value={products}
            color="bg-blue-600"
          />

          <StatsCard
            title="Reservations"
            value={reservations}
            color="bg-green-600"
          />

          <StatsCard
            title="Warehouses"
            value={warehouses}
            color="bg-purple-600"
          />

        </div>

      </div>

    </div>
  );
}