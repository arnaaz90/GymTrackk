export default function StatCard({
  icon,
  title,
  value,
  subtitle,
}) {
  return (
    <div className="bg-zinc-900 rounded-3xl p-5">

      <div className="flex gap-2 text-zinc-400">
        {icon}
        {title}
      </div>

      <p className="text-4xl font-black mt-3">
        {value}
      </p>

      <span className="text-zinc-500">
        {subtitle}
      </span>

    </div>
  );
}