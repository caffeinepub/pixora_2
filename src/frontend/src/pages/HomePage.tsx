import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import PostCard from "../components/PostCard";
import StoryRing from "../components/StoryRing";
import {
  SAMPLE_POSTS,
  SAMPLE_STORIES,
  type SampleUser,
  getSampleUserById,
} from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useAllPosts, useToggleLike } from "../hooks/useQueries";

interface StoryViewerProps {
  story: (typeof SAMPLE_STORIES)[0];
  author: SampleUser | undefined;
  onClose: () => void;
}

function StoryViewer({ story, author, onClose }: StoryViewerProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-ocid="stories.dialog"
    >
      <button
        type="button"
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white"
        onClick={onClose}
        data-ocid="stories.close_button"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        {author && (
          <>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white flex-shrink-0"
              style={{ backgroundColor: author.avatarColor }}
            >
              {author.displayName[0]}
            </div>
            <div>
              <p className="text-white font-semibold text-sm">
                {author.displayName}
              </p>
              <p className="text-white/70 text-xs">@{author.username}</p>
            </div>
          </>
        )}
      </div>

      {/* Progress bar */}
      <div className="absolute top-2 left-4 right-4 h-0.5 bg-white/30 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-white rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          onAnimationComplete={onClose}
        />
      </div>

      {story.imageUrl ? (
        <img
          src={story.imageUrl}
          alt={`${author?.displayName ?? "User"}'s story`}
          className="h-full w-full object-cover max-h-screen max-w-sm"
        />
      ) : (
        <div className="w-full max-w-sm h-full flex items-center justify-center bg-gradient-to-br from-brand/80 to-brand-glow px-8">
          <p className="text-white text-2xl font-bold text-center leading-relaxed">
            {story.text}
          </p>
        </div>
      )}

      {story.text && story.imageUrl && (
        <div className="absolute bottom-8 left-0 right-0 px-6">
          <p className="text-white text-xl font-bold text-center drop-shadow-lg">
            {story.text}
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default function HomePage() {
  const { identity } = useInternetIdentity();
  const { data: backendPosts } = useAllPosts();
  const toggleLikeMutation = useToggleLike();
  const [activeStory, setActiveStory] = useState<
    (typeof SAMPLE_STORIES)[0] | null
  >(null);
  const [viewedStories, setViewedStories] = useState<Set<string>>(new Set());

  const handleStoryOpen = (story: (typeof SAMPLE_STORIES)[0]) => {
    setActiveStory(story);
    setViewedStories((prev) => new Set([...prev, story.id]));
  };

  const handleLike = (_postId: string) => {
    if (!identity) return;
    // Sample posts use "sp1", "sp2" etc — not real post IDs, no-op for now
  };

  // Sort sample posts by timestamp (newest first)
  const allPosts = [...SAMPLE_POSTS].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Stories bar */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex gap-4 px-4 py-3 overflow-x-auto hide-scrollbar">
          {/* Add story button (current user) */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground/40 flex items-center justify-center hover:border-brand transition-colors cursor-pointer">
              <span className="text-2xl text-muted-foreground/60">+</span>
            </div>
            <span className="text-xs text-muted-foreground">Your story</span>
          </div>

          {/* Sample user stories */}
          {SAMPLE_STORIES.map((story, i) => {
            const author = getSampleUserById(story.authorId);
            if (!author) return null;
            return (
              <StoryRing
                key={story.id}
                name={author.displayName}
                avatarColor={author.avatarColor}
                hasStory={true}
                isViewed={viewedStories.has(story.id)}
                onClick={() => handleStoryOpen(story)}
                index={i}
              />
            );
          })}
        </div>
      </div>

      {/* Posts feed */}
      <div className="px-3 pt-3 pb-24">
        {allPosts.length === 0 && (
          <div className="text-center py-16" data-ocid="feed.empty_state">
            <p className="text-muted-foreground text-lg">No posts yet</p>
            <p className="text-muted-foreground text-sm mt-1">
              Be the first to share something!
            </p>
          </div>
        )}

        {allPosts.map((post, i) => {
          const author = getSampleUserById(post.authorId);
          if (!author) return null;
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <PostCard
                id={post.id}
                content={post.content}
                authorName={author.displayName}
                authorUsername={author.username}
                authorColor={author.avatarColor}
                imageUrl={post.imageUrl}
                timestamp={post.timestamp}
                likeCount={post.likeCount}
                liked={post.liked}
                onLike={() => handleLike(post.id)}
                index={i}
              />
            </motion.div>
          );
        })}

        {/* Backend posts */}
        {backendPosts?.map((post, i) => (
          <motion.div
            key={post.id.toString()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (allPosts.length + i) * 0.05, duration: 0.3 }}
          >
            <PostCard
              id={post.id.toString()}
              content={post.content}
              authorName={post.author.toString().slice(0, 8)}
              authorUsername={post.author.toString().slice(0, 8)}
              imageUrl={post.imageUrl}
              timestamp={Number(post.timestamp) / 1_000_000}
              likeCount={0}
              liked={false}
              onLike={() => toggleLikeMutation.mutate(post.id)}
              index={allPosts.length + i}
            />
          </motion.div>
        ))}
      </div>

      {/* Story viewer */}
      <AnimatePresence>
        {activeStory && (
          <StoryViewer
            story={activeStory}
            author={getSampleUserById(activeStory.authorId)}
            onClose={() => setActiveStory(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
