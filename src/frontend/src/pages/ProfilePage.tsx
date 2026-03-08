import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Check,
  Edit2,
  Grid3X3,
  Loader2,
  MessageSquare,
  Send,
  Settings,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import AvatarCircle from "../components/AvatarCircle";
import {
  SAMPLE_AVATAR_COLORS,
  SAMPLE_POSTS,
  SAMPLE_USERS,
  getSampleUserById,
  timeAgo,
} from "../data/sampleData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllConversations,
  useCallerProfile,
  useSaveProfile,
  useSendMessage,
} from "../hooks/useQueries";

interface DMThreadProps {
  userId: string;
  userName: string;
  onBack: () => void;
}

function DMThread({ userId, userName, onBack }: DMThreadProps) {
  const [message, setMessage] = useState("");
  const sendMessage = useSendMessage();

  const sampleMessages = [
    {
      id: "1",
      content: "Hey! Love your photos 📸",
      fromMe: false,
      timestamp: Date.now() - 1000 * 60 * 60,
    },
    {
      id: "2",
      content: "Thank you so much! Caught it at golden hour 😊",
      fromMe: true,
      timestamp: Date.now() - 1000 * 60 * 55,
    },
    {
      id: "3",
      content: "What camera do you use?",
      fromMe: false,
      timestamp: Date.now() - 1000 * 60 * 30,
    },
    {
      id: "4",
      content:
        "Sony A7IV mostly, but the best camera is the one you have with you!",
      fromMe: true,
      timestamp: Date.now() - 1000 * 60 * 25,
    },
  ];

  const handleSend = () => {
    if (!message.trim()) return;
    toast.success("Message sent!");
    setMessage("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
        <button
          type="button"
          className="p-1 -ml-1 rounded-full hover:bg-muted transition-colors"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-white"
            style={{
              backgroundColor:
                getSampleUserById(userId)?.avatarColor || "#6E9EEB",
            }}
          >
            {userName[0]}
          </div>
          <div>
            <p className="font-semibold text-sm">{userName}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {sampleMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.fromMe ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm ${
                msg.fromMe
                  ? "bg-brand text-white rounded-br-sm"
                  : "bg-muted text-foreground rounded-bl-sm"
              }`}
            >
              <p>{msg.content}</p>
              <p
                className={`text-xs mt-1 ${msg.fromMe ? "text-white/60" : "text-muted-foreground"}`}
              >
                {timeAgo(msg.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 px-4 py-3 border-t border-border">
        <Input
          placeholder="Message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 h-10 rounded-xl border-border bg-muted/50 text-sm"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          data-ocid="dm.message_input"
        />
        <Button
          size="icon"
          className="w-10 h-10 rounded-xl bg-brand hover:bg-brand/90 text-white border-0 flex-shrink-0"
          onClick={handleSend}
          disabled={!message.trim() || sendMessage.isPending}
          data-ocid="dm.send_button"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { identity, clear } = useInternetIdentity();
  const { data: profile } = useCallerProfile();
  const saveProfile = useSaveProfile();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [activeDM, setActiveDM] = useState<string | null>(null);

  const userPosts = SAMPLE_POSTS.filter((p) => p.authorId === "alex").slice(
    0,
    6,
  );

  const principalId = identity?.getPrincipal().toString();

  const currentProfile = profile ?? {
    displayName: "New User",
    username: principalId?.slice(0, 8) ?? "user",
    bio: "No bio yet",
    avatarColor: SAMPLE_AVATAR_COLORS[0],
  };

  const startEdit = () => {
    setDisplayName(currentProfile.displayName);
    setUsername(currentProfile.username);
    setBio(currentProfile.bio);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
  };

  const saveEdit = async () => {
    if (!displayName.trim() || !username.trim()) return;
    try {
      await saveProfile.mutateAsync({
        displayName: displayName.trim(),
        username: username.trim(),
        bio: bio.trim(),
        avatarColor: currentProfile.avatarColor,
      });
      toast.success("Profile updated!");
      setEditing(false);
    } catch {
      toast.error("Failed to update profile");
    }
  };

  const dmConversations = SAMPLE_USERS.slice(0, 3);

  if (activeDM) {
    const user = getSampleUserById(activeDM);
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <DMThread
          userId={activeDM}
          userName={user?.displayName ?? "User"}
          onBack={() => setActiveDM(null)}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Profile header */}
      <div className="px-4 pt-5 pb-4">
        <div className="flex items-start justify-between mb-4">
          <AvatarCircle
            name={currentProfile.displayName}
            avatarColor={currentProfile.avatarColor}
            size="xl"
          />
          <div className="flex gap-2">
            {!editing && (
              <Button
                variant="outline"
                size="sm"
                className="h-9 rounded-xl text-sm"
                onClick={startEdit}
                data-ocid="profile.edit_button"
              >
                <Edit2 className="w-3.5 h-3.5 mr-1.5" />
                Edit
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="h-9 w-9 rounded-xl p-0"
              onClick={clear}
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Profile info / Edit form */}
        <AnimatePresence mode="wait">
          {editing ? (
            <motion.div
              key="edit"
              className="space-y-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <div>
                <Label className="text-xs text-muted-foreground mb-1">
                  Display Name
                </Label>
                <Input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="h-9 rounded-xl border-border bg-muted/50 text-sm"
                  data-ocid="profile.displayname_input"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1">
                  Username
                </Label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-9 rounded-xl border-border bg-muted/50 text-sm"
                  placeholder="username"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1">
                  Bio
                </Label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="resize-none rounded-xl border-border bg-muted/50 text-sm min-h-[70px]"
                  placeholder="Tell the world about yourself..."
                  data-ocid="profile.bio_input"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  className="flex-1 h-9 rounded-xl bg-brand hover:bg-brand/90 text-white border-0 text-sm"
                  onClick={saveEdit}
                  disabled={saveProfile.isPending}
                  data-ocid="profile.save_button"
                >
                  {saveProfile.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1.5" />
                      Save Changes
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 h-9 rounded-xl text-sm"
                  onClick={cancelEdit}
                >
                  <X className="w-3.5 h-3.5 mr-1.5" />
                  Cancel
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              <h1 className="font-display font-bold text-xl text-foreground">
                {currentProfile.displayName}
              </h1>
              <p className="text-sm text-muted-foreground">
                @{currentProfile.username}
              </p>
              {currentProfile.bio && (
                <p className="text-sm text-foreground mt-2 leading-relaxed">
                  {currentProfile.bio}
                </p>
              )}

              {/* Stats */}
              <div className="flex gap-6 mt-4">
                <button type="button" className="text-center">
                  <p className="font-bold text-lg text-foreground leading-tight">
                    {userPosts.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Posts</p>
                </button>
                <button type="button" className="text-center">
                  <p className="font-bold text-lg text-foreground leading-tight">
                    248
                  </p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </button>
                <button type="button" className="text-center">
                  <p className="font-bold text-lg text-foreground leading-tight">
                    182
                  </p>
                  <p className="text-xs text-muted-foreground">Following</p>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tabs: Posts / Messages */}
      <Tabs defaultValue="posts" className="w-full">
        <TabsList
          className="w-full grid grid-cols-2 bg-muted mx-4 rounded-xl h-10 mb-0"
          style={{ width: "calc(100% - 2rem)" }}
        >
          <TabsTrigger
            value="posts"
            className="rounded-lg text-sm data-[state=active]:bg-card"
            data-ocid="profile.posts.tab"
          >
            <Grid3X3 className="w-3.5 h-3.5 mr-1.5" />
            Posts
          </TabsTrigger>
          <TabsTrigger
            value="messages"
            className="rounded-lg text-sm data-[state=active]:bg-card"
            data-ocid="profile.messages.tab"
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
            Messages
          </TabsTrigger>
        </TabsList>

        {/* Posts grid */}
        <TabsContent value="posts" className="mt-3 px-4">
          {userPosts.length === 0 ? (
            <div
              className="text-center py-12"
              data-ocid="profile.posts.empty_state"
            >
              <Grid3X3 className="w-10 h-10 text-muted-foreground/40 mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">No posts yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1">
              {userPosts.map((post, i) => (
                <motion.div
                  key={post.id}
                  className="aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {post.imageUrl ? (
                    <img
                      src={post.imageUrl}
                      alt={post.content.slice(0, 20)}
                      className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      <p className="text-xs text-muted-foreground text-center leading-tight line-clamp-3">
                        {post.content}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Messages / DMs */}
        <TabsContent value="messages" className="mt-3 px-4 space-y-2">
          {dmConversations.length === 0 ? (
            <div className="text-center py-12" data-ocid="dm.empty_state">
              <MessageSquare className="w-10 h-10 text-muted-foreground/40 mx-auto mb-2" />
              <p className="text-muted-foreground text-sm">No messages yet</p>
            </div>
          ) : (
            dmConversations.map((user, i) => (
              <motion.button
                key={user._sampleId}
                className="w-full flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:bg-muted/50 transition-colors text-left"
                onClick={() => setActiveDM(user._sampleId)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                data-ocid={`dm.conversation.item.${i + 1}`}
              >
                <AvatarCircle
                  name={user.displayName}
                  avatarColor={user.avatarColor}
                  size="sm"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">
                    {user.displayName}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    @{user.username} · Tap to view
                  </p>
                </div>
                <MessageSquare className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
              </motion.button>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
