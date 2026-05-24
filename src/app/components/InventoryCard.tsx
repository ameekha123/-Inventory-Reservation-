type InventoryCardProps = {
  product: string;
  warehouse: string;
  stock: number;
  reserved: number;
};

export default function InventoryCard({
  product,
  warehouse,
  stock,
  reserved,
}: InventoryCardProps) {
  return (
    <div
      className="
      bg-zinc-900
      text-white
      rounded-xl
      p-6
      hover:scale-105
      transition
      shadow-lg
    "
    >
      <h2
        className="
        text-3xl
        mb-4
      "
      >
        {product}
      </h2>

      <p>
        Warehouse: {warehouse}
      </p>

      <p>
        Total: {stock}
      </p>

      <p>
        Reserved: {reserved}
      </p>

      <p
        className="
        text-green-400
        mt-3
      "
      >
        Available: {stock - reserved}
      </p>
    </div>
  );
}
