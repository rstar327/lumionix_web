// components/ui/SkeletonLoader.jsx
export default function SkeletonLoader({
  width = "200px",
  height = "30px",
  className = "",
}) {
  return (
    <div
      className={`relative overflow-hidden bg-zinc-800 rounded-md ${className}`}
      style={{ width, height }}
    >
      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-zinc-500/20 to-transparent" />
    </div>
  );
}
