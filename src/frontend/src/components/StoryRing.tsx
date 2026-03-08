import AvatarCircle from "./AvatarCircle";

interface StoryRingProps {
  name: string;
  avatarColor?: string;
  hasStory?: boolean;
  isViewed?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  index?: number;
}

export default function StoryRing({
  name,
  avatarColor,
  hasStory = true,
  isViewed = false,
  size = "md",
  onClick,
  className = "",
  index = 0,
}: StoryRingProps) {
  const ringSize =
    size === "sm" ? "w-14 h-14" : size === "md" ? "w-16 h-16" : "w-20 h-20";
  const avatarSize = size === "sm" ? "xs" : size === "md" ? "sm" : "md";

  return (
    <button
      type="button"
      className={`flex flex-col items-center gap-1 flex-shrink-0 ${className}`}
      onClick={onClick}
      data-ocid={`stories.item.${index + 1}`}
    >
      <div
        className={`${ringSize} rounded-full flex items-center justify-center p-0.5 ${
          hasStory && !isViewed
            ? "story-ring"
            : hasStory && isViewed
              ? "bg-muted"
              : "bg-transparent"
        }`}
      >
        <div className="rounded-full p-0.5 bg-background w-full h-full flex items-center justify-center">
          <AvatarCircle
            name={name}
            avatarColor={avatarColor}
            size={avatarSize}
          />
        </div>
      </div>
      <span className="text-xs text-muted-foreground truncate max-w-[56px] leading-tight">
        {name.split(" ")[0]}
      </span>
    </button>
  );
}
