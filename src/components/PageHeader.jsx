export default function PageHeader({
  title,
  subtitle,
  icon,
}) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <p className="text-green-400 text-xs tracking-[5px] font-bold">
          GYMTRACK
        </p>

        {subtitle && (
          <p className="text-zinc-500 mt-2">
            {subtitle}
          </p>
        )}

        <h1 className="text-3xl font-black mt-1">
          {title}
        </h1>
      </div>

      <div className="bg-green-500 rounded-full p-4">
        {icon}
      </div>
    </div>
  );
}