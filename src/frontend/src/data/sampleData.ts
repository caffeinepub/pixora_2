import type { Post, Story, UserProfile } from "../backend.d";
import { Variant_like_follow } from "../backend.d";

export const SAMPLE_AVATAR_COLORS = [
  "#E8705A",
  "#6E9EEB",
  "#68C58E",
  "#C97DD5",
  "#E8A44A",
  "#5BBFBA",
  "#E87097",
  "#7B8FE8",
];

export interface SampleUser extends UserProfile {
  _sampleId: string;
}

export const SAMPLE_USERS: SampleUser[] = [
  {
    _sampleId: "alex",
    username: "alexrivera",
    displayName: "Alex Rivera",
    bio: "Photography enthusiast 📸 | Golden hour chaser | Based in SF",
    avatarColor: "#E8705A",
  },
  {
    _sampleId: "maya",
    username: "mayachen",
    displayName: "Maya Chen",
    bio: "Coffee & code ☕ | Frontend dev by day | Matcha by night",
    avatarColor: "#6E9EEB",
  },
  {
    _sampleId: "jordan",
    username: "jordanlee",
    displayName: "Jordan Lee",
    bio: "Travel lover 🌍 | 47 countries and counting | Adventure first",
    avatarColor: "#68C58E",
  },
  {
    _sampleId: "sam",
    username: "sampatel",
    displayName: "Sam Patel",
    bio: "Foodie 🍕 | Home chef | Restaurant reviewer | Always hungry",
    avatarColor: "#C97DD5",
  },
];

export interface SamplePost {
  id: string;
  _sampleId: string;
  content: string;
  authorId: string;
  imageUrl?: string;
  timestamp: number;
  likeCount: number;
  liked: boolean;
}

export const SAMPLE_POSTS: SamplePost[] = [
  {
    id: "sp1",
    _sampleId: "sp1",
    content:
      "Golden hour at Baker Beach never gets old. The way the light hits the bridge... pure magic. 🌉✨",
    authorId: "alex",
    imageUrl: "https://picsum.photos/seed/beach1/600/400",
    timestamp: Date.now() - 1000 * 60 * 45,
    likeCount: 142,
    liked: false,
  },
  {
    id: "sp2",
    _sampleId: "sp2",
    content:
      "My new home office setup is finally complete. Dual monitors, standing desk, and enough plants to start a jungle. Productivity levels: off the charts 🌿💻",
    authorId: "maya",
    imageUrl: "https://picsum.photos/seed/office1/600/400",
    timestamp: Date.now() - 1000 * 60 * 120,
    likeCount: 89,
    liked: true,
  },
  {
    id: "sp3",
    _sampleId: "sp3",
    content:
      "Sunrise at Angkor Wat. Woke up at 4am and it was worth every second. One of those experiences that changes how you see the world. 🌅🏛️",
    authorId: "jordan",
    imageUrl: "https://picsum.photos/seed/temple1/600/400",
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    likeCount: 267,
    liked: false,
  },
  {
    id: "sp4",
    _sampleId: "sp4",
    content:
      "Homemade ramen from scratch. 18 hours of slow-cooked tonkotsu broth, chashu pork, and a perfectly soft-boiled egg. Worth every minute. 🍜",
    authorId: "sam",
    imageUrl: "https://picsum.photos/seed/ramen1/600/400",
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    likeCount: 198,
    liked: false,
  },
  {
    id: "sp5",
    _sampleId: "sp5",
    content:
      "Misty mornings in the redwoods. Shot this at 6am with just ambient light. Sometimes the best camera is the one you have with you 🌲",
    authorId: "alex",
    imageUrl: "https://picsum.photos/seed/forest1/600/400",
    timestamp: Date.now() - 1000 * 60 * 60 * 8,
    likeCount: 311,
    liked: false,
  },
  {
    id: "sp6",
    _sampleId: "sp6",
    content:
      "Just shipped a new feature after 3 weeks of debugging. The feeling when tests go green is better than any coffee. Almost. ☕🎉",
    authorId: "maya",
    timestamp: Date.now() - 1000 * 60 * 60 * 10,
    likeCount: 73,
    liked: false,
  },
  {
    id: "sp7",
    _sampleId: "sp7",
    content:
      "Street food in Bangkok hits different at midnight. Pad see ew for ฿40 ($1.10) and it's the best thing I've eaten all year 🇹🇭",
    authorId: "jordan",
    imageUrl: "https://picsum.photos/seed/bangkok1/600/400",
    timestamp: Date.now() - 1000 * 60 * 60 * 16,
    likeCount: 156,
    liked: false,
  },
  {
    id: "sp8",
    _sampleId: "sp8",
    content:
      "Saturday morning farmers market haul. Heirloom tomatoes, fresh basil, burrata, and a ridiculous amount of peaches 🍑",
    authorId: "sam",
    imageUrl: "https://picsum.photos/seed/market1/600/400",
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
    likeCount: 124,
    liked: false,
  },
];

export interface SampleStory {
  id: string;
  authorId: string;
  imageUrl?: string;
  text?: string;
  timestamp: number;
}

export const SAMPLE_STORIES: SampleStory[] = [
  {
    id: "ss1",
    authorId: "alex",
    imageUrl: "https://picsum.photos/seed/story1/400/700",
    text: "Morning vibes ✨",
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: "ss2",
    authorId: "maya",
    imageUrl: "https://picsum.photos/seed/story2/400/700",
    text: "Coffee first ☕",
    timestamp: Date.now() - 1000 * 60 * 90,
  },
  {
    id: "ss3",
    authorId: "jordan",
    imageUrl: "https://picsum.photos/seed/story3/400/700",
    text: "Day 12 of the trip 🌍",
    timestamp: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: "ss4",
    authorId: "sam",
    text: "What should I cook tonight? 🍳",
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
  },
];

export const { like: NOTIF_LIKE, follow: NOTIF_FOLLOW } = Variant_like_follow;

export function getSampleUserById(id: string): SampleUser | undefined {
  return SAMPLE_USERS.find((u) => u._sampleId === id);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function timeAgo(timestamp: number | bigint): string {
  const ms =
    typeof timestamp === "bigint" ? Number(timestamp) / 1_000_000 : timestamp;
  const diff = Date.now() - ms;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString();
}
