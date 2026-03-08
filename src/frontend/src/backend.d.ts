import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Story {
    id: StoryId;
    content: StoryContent;
    expiresAt: Time;
    author: UserId;
    timestamp: Time;
}
export type StoryId = bigint;
export interface StoryContent {
    text?: string;
    imageUrl?: string;
}
export type PostId = bigint;
export type UserId = Principal;
export type MessageId = bigint;
export type NotificationId = bigint;
export interface Notification {
    id: NotificationId;
    notifType: Variant_like_follow;
    isRead: boolean;
    toUser: UserId;
    timestamp: Time;
    fromUser: UserId;
    postId?: PostId;
}
export interface Post {
    id: PostId;
    content: string;
    author: UserId;
    imageUrl?: string;
    timestamp: Time;
}
export interface Message {
    id: MessageId;
    content: string;
    toUser: UserId;
    timestamp: Time;
    fromUser: UserId;
}
export interface UserProfile {
    bio: string;
    username: string;
    displayName: string;
    avatarColor: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_like_follow {
    like = "like",
    follow = "follow"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createNotification(fromUser: UserId, toUser: UserId, notifType: Variant_like_follow, postId: PostId | null): Promise<void>;
    createOrUpdateProfile(profile: UserProfile): Promise<void>;
    createPost(content: string, imageUrl: string | null): Promise<Post>;
    createStory(content: StoryContent): Promise<void>;
    followUser(userToFollow: UserId): Promise<void>;
    getActiveStories(user: UserId): Promise<Array<Story>>;
    getAllActiveStories(): Promise<Array<[UserId, Array<Story>]>>;
    getAllConversations(): Promise<Array<UserId>>;
    getAllPosts(): Promise<Array<Post>>;
    getAllUsers(): Promise<Array<UserProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getConversation(withUser: UserId): Promise<Array<Message>>;
    getFollowers(user: UserId): Promise<Array<UserId>>;
    getFollowing(user: UserId): Promise<Array<UserId>>;
    getLikeCount(postId: PostId): Promise<bigint>;
    getNotifications(): Promise<Array<Notification>>;
    getPostsByUser(user: UserId): Promise<Array<Post>>;
    getUserByUsername(username: string): Promise<UserProfile | null>;
    getUserProfile(user: UserId): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isFollowing(targetUser: UserId): Promise<boolean>;
    markNotificationAsRead(notificationId: NotificationId): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    sendMessage(toUser: UserId, content: string): Promise<void>;
    toggleLike(postId: PostId): Promise<void>;
    unfollowUser(userToUnfollow: UserId): Promise<void>;
}
