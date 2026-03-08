import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Heart, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import { Variant_like_follow } from "../backend.d";
import AvatarCircle from "../components/AvatarCircle";
import { SAMPLE_USERS, timeAgo } from "../data/sampleData";
import { useMarkNotificationRead, useNotifications } from "../hooks/useQueries";

interface SampleNotif {
  id: string;
  type: "like" | "follow";
  fromUser: (typeof SAMPLE_USERS)[0];
  timestamp: number;
  isRead: boolean;
  postSnippet?: string;
}

const SAMPLE_NOTIFS: SampleNotif[] = [
  {
    id: "n1",
    type: "like",
    fromUser: SAMPLE_USERS[1],
    timestamp: Date.now() - 1000 * 60 * 12,
    isRead: false,
    postSnippet: "Golden hour at Baker Beach...",
  },
  {
    id: "n2",
    type: "follow",
    fromUser: SAMPLE_USERS[2],
    timestamp: Date.now() - 1000 * 60 * 45,
    isRead: false,
  },
  {
    id: "n3",
    type: "like",
    fromUser: SAMPLE_USERS[3],
    timestamp: Date.now() - 1000 * 60 * 90,
    isRead: true,
    postSnippet: "Misty mornings in the redwoods...",
  },
  {
    id: "n4",
    type: "follow",
    fromUser: SAMPLE_USERS[0],
    timestamp: Date.now() - 1000 * 60 * 60 * 4,
    isRead: true,
  },
  {
    id: "n5",
    type: "like",
    fromUser: SAMPLE_USERS[1],
    timestamp: Date.now() - 1000 * 60 * 60 * 8,
    isRead: true,
    postSnippet: "Saturday morning farmers market...",
  },
];

export default function NotificationsPage() {
  const { data: backendNotifs } = useNotifications();
  const markRead = useMarkNotificationRead();

  const unreadCount = SAMPLE_NOTIFS.filter((n) => !n.isRead).length;

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-foreground" />
            <h1 className="font-display font-bold text-lg">Notifications</h1>
            {unreadCount > 0 && (
              <Badge className="bg-brand text-white text-xs h-5 px-1.5 rounded-full">
                {unreadCount}
              </Badge>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-muted-foreground h-8"
              data-ocid="notifications.mark_read_button"
            >
              <CheckCheck className="w-3.5 h-3.5 mr-1" />
              Mark all read
            </Button>
          )}
        </div>
      </div>

      <div className="px-4 pt-4 space-y-2">
        {SAMPLE_NOTIFS.length === 0 && (
          <div
            className="text-center py-16"
            data-ocid="notifications.empty_state"
          >
            <Bell className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        )}

        {SAMPLE_NOTIFS.map((notif, i) => (
          <motion.div
            key={notif.id}
            className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${
              !notif.isRead
                ? "bg-brand-soft/50 border-brand/20"
                : "bg-card border-border"
            }`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            data-ocid={`notifications.item.${i + 1}`}
          >
            <div className="relative flex-shrink-0">
              <AvatarCircle
                name={notif.fromUser.displayName}
                avatarColor={notif.fromUser.avatarColor}
                size="sm"
              />
              <div
                className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
                  notif.type === "like" ? "bg-red-500" : "bg-brand"
                }`}
              >
                {notif.type === "like" ? (
                  <Heart className="w-2.5 h-2.5 text-white fill-white" />
                ) : (
                  <UserPlus className="w-2.5 h-2.5 text-white" />
                )}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-snug">
                <span className="font-semibold">
                  {notif.fromUser.displayName}
                </span>
                {notif.type === "like"
                  ? " liked your post"
                  : " started following you"}
                {notif.postSnippet && (
                  <span className="text-muted-foreground">
                    {" "}
                    · {notif.postSnippet}
                  </span>
                )}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {timeAgo(notif.timestamp)}
              </p>
            </div>

            {!notif.isRead && (
              <div className="w-2 h-2 rounded-full bg-brand flex-shrink-0 mt-1.5" />
            )}
          </motion.div>
        ))}

        {/* Backend notifications */}
        {backendNotifs?.map((notif, i) => (
          <motion.div
            key={notif.id.toString()}
            className={`flex items-start gap-3 p-3 rounded-xl border ${
              !notif.isRead
                ? "bg-brand-soft/50 border-brand/20"
                : "bg-card border-border"
            }`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            data-ocid={`notifications.item.${SAMPLE_NOTIFS.length + i + 1}`}
          >
            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              {notif.notifType === Variant_like_follow.like ? (
                <Heart className="w-4 h-4 text-red-500" />
              ) : (
                <UserPlus className="w-4 h-4 text-brand" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm text-foreground">
                {notif.notifType === Variant_like_follow.like
                  ? "Someone liked your post"
                  : "Someone followed you"}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {timeAgo(Number(notif.timestamp) / 1_000_000)}
              </p>
            </div>
            {!notif.isRead && (
              <button
                type="button"
                className="text-xs text-brand hover:underline flex-shrink-0"
                onClick={() => markRead.mutate(notif.id)}
              >
                Mark read
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
