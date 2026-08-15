import { Star } from "lucide-react";

interface RatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

const Rating = ({
  rating,
  reviewCount,
  size = "sm",
}: RatingProps) => {
  const starSize = size === "sm" ? 13 : 16;

  return (
    <div className="flex items-center gap-1">
      <span className="flex items-center gap-1 rounded-md bg-green-600 px-1.5 py-0.5 text-xs font-semibold text-white">
        {rating.toFixed(1)}
        <Star size={starSize} fill="currentColor" />
      </span>

      {reviewCount !== undefined && (
        <span className="text-xs text-zinc-400">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
};

export default Rating;