import { getInitials } from "../data/sampleData";

interface AvatarCircleProps {
  name: string;
  avatarColor?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  imageUrl?: string;
  className?: string;
}

const sizeClasses = {
  xs: "w-7 h-7 text-xs",
  sm: "w-9 h-9 text-sm",
  md: "w-11 h-11 text-base",
  lg: "w-14 h-14 text-lg",
  xl: "w-20 h-20 text-2xl",
};

export default function AvatarCircle({
  name,
  avatarColor,
  size = "md",
  imageUrl,
  className = "",
}: AvatarCircleProps) {
  const initials = getInitials(name);
  const bg = avatarColor || "#6E9EEB";
  const sizeClass = sizeClasses[size];

  if (imageUrl) {
    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden flex-shrink-0 ${className}`}
      >
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0 ${className}`}
      style={{ backgroundColor: bg }}
    >
      {initials}
    </div>
  );
}
