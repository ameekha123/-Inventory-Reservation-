type StatsCardProps = {
  title: string;
  value: string | number;
  color: string;
};

export default function StatsCard({
  title,
  value,
  color,
}: StatsCardProps) {
  return (
    <div
      className={`
      ${color}
      rounded-xl
      p-6
      shadow-lg
      text-white
    `}
    >
      <h3 className="text-lg">
        {title}
      </h3>

      <p className="text-5xl font-bold">
        {value}
      </p>
    </div>
  );
}