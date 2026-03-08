import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import AvatarCircle from "../components/AvatarCircle";
import {
  SAMPLE_POSTS,
  SAMPLE_USERS,
  getSampleUserById,
} from "../data/sampleData";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [following, setFollowing] = useState<Set<string>>(new Set());

  const filteredUsers = SAMPLE_USERS.filter(
    (u) =>
      query === "" ||
      u.displayName.toLowerCase().includes(query.toLowerCase()) ||
      u.username.toLowerCase().includes(query.toLowerCase()),
  );

  const postsWithImages = SAMPLE_POSTS.filter((p) => p.imageUrl);

  const toggleFollow = (userId: string) => {
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(userId)) {
        next.delete(userId);
      } else {
        next.add(userId);
      }
      return next;
    });
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Search header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9 bg-muted border-transparent h-10 rounded-xl"
            placeholder="Search people..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            data-ocid="explore.search_input"
          />
        </div>
      </div>

      <div className="px-4 pt-4">
        {/* Users section */}
        {filteredUsers.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              People
            </h2>
            <div className="space-y-2">
              {filteredUsers.map((user, i) => {
                const isFollowing = following.has(user._sampleId);
                return (
                  <motion.div
                    key={user._sampleId}
                    className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`explore.user.item.${i + 1}`}
                  >
                    <AvatarCircle
                      name={user.displayName}
                      avatarColor={user.avatarColor}
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        @{user.username}
                      </p>
                      {user.bio && (
                        <p className="text-xs text-muted-foreground/80 mt-0.5 truncate">
                          {user.bio}
                        </p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant={isFollowing ? "outline" : "default"}
                      className={`text-xs px-3 h-8 flex-shrink-0 rounded-lg ${
                        !isFollowing
                          ? "bg-brand hover:bg-brand/90 text-white border-0"
                          : ""
                      }`}
                      onClick={() => toggleFollow(user._sampleId)}
                      data-ocid={`explore.follow_button.${i + 1}`}
                    >
                      {isFollowing ? "Following" : "Follow"}
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* Posts grid */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Explore
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {postsWithImages.map((post, i) => {
              const author = getSampleUserById(post.authorId);
              return (
                <motion.div
                  key={post.id}
                  className="aspect-square bg-muted rounded-xl overflow-hidden relative group cursor-pointer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <img
                    src={post.imageUrl}
                    alt={post.content.slice(0, 30)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-end p-2">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {author && (
                        <span className="text-white text-xs font-medium truncate block">
                          @{author.username}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
