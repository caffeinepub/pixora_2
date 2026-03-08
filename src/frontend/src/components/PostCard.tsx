import { Heart, MessageCircle, MoreHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { timeAgo } from "../data/sampleData";
import AvatarCircle from "./AvatarCircle";

interface PostCardProps {
  id: string;
  content: string;
  authorName: string;
  authorUsername: string;
  authorColor?: string;
  imageUrl?: string;
  timestamp: number | bigint;
  likeCount: number;
  liked?: boolean;
  onLike?: () => void;
  index?: number;
  onAuthorClick?: () => void;
}

export default function PostCard({
  id: _id,
  content,
  authorName,
  authorUsername,
  authorColor,
  imageUrl,
  timestamp,
  likeCount,
  liked = false,
  onLike,
  index = 0,
  onAuthorClick,
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(liked);
  const [localLikes, setLocalLikes] = useState(likeCount);
  const [heartScale, setHeartScale] = useState(1);

  const handleLike = () => {
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLocalLikes((prev) => (newLiked ? prev + 1 : prev - 1));
    setHeartScale(1.4);
    setTimeout(() => setHeartScale(1), 200);
    onLike?.();
  };

  return (
    <article
      className="bg-card border border-border rounded-2xl overflow-hidden mb-3 shadow-xs"
      data-ocid={`feed.post.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <button
          type="button"
          className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
          onClick={onAuthorClick}
        >
          <AvatarCircle name={authorName} avatarColor={authorColor} size="sm" />
          <div className="text-left">
            <p className="font-semibold text-sm text-foreground leading-tight">
              {authorName}
            </p>
            <p className="text-xs text-muted-foreground leading-tight">
              @{authorUsername}
            </p>
          </div>
        </button>
        <button
          type="button"
          className="p-1 rounded-full hover:bg-muted transition-colors"
        >
          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Image */}
      {imageUrl && (
        <div className="w-full aspect-[4/3] overflow-hidden">
          <img
            src={imageUrl}
            alt={`Shared by ${authorName}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-sm text-foreground leading-relaxed">{content}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 px-3 pb-3 pt-2">
        <button
          type="button"
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl hover:bg-muted transition-colors"
          onClick={handleLike}
          data-ocid={`post.like_button.${index + 1}`}
          aria-label={isLiked ? "Unlike post" : "Like post"}
        >
          <motion.div
            animate={{ scale: heartScale }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
          >
            <Heart
              className={`w-5 h-5 transition-colors duration-150 ${isLiked ? "fill-brand text-brand" : "text-muted-foreground"}`}
            />
          </motion.div>
          <span
            className={`text-sm font-medium ${isLiked ? "text-brand" : "text-muted-foreground"}`}
          >
            {localLikes}
          </span>
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl hover:bg-muted transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-muted-foreground" />
        </button>
        <div className="ml-auto">
          <span className="text-xs text-muted-foreground">
            {timeAgo(timestamp)}
          </span>
        </div>
      </div>
    </article>
  );
}
