import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { StoryContent, UserProfile } from "../backend.d";
import { Variant_like_follow } from "../backend.d";
import { useActor } from "./useActor";

export function useCallerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllPosts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePostsByUser(userId: string | undefined) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["postsByUser", userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      // userId is a Principal - we need to use it directly
      return [];
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useAllUsers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNotifications() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNotifications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllActiveStories() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allActiveStories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllActiveStories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllConversations() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allConversations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllConversations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
      void queryClient.invalidateQueries({ queryKey: ["allUsers"] });
    },
  });
}

export function useCreatePost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      content,
      imageUrl,
    }: { content: string; imageUrl: string | null }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.createPost(content, imageUrl);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["allPosts"] });
    },
  });
}

export function useToggleLike() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (postId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.toggleLike(postId);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["allPosts"] });
    },
  });
}

export function useFollowUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: import("@icp-sdk/core/principal").Principal) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.followUser(userId);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["allUsers"] });
      void queryClient.invalidateQueries({ queryKey: ["followers"] });
      void queryClient.invalidateQueries({ queryKey: ["following"] });
    },
  });
}

export function useUnfollowUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId: import("@icp-sdk/core/principal").Principal) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.unfollowUser(userId);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["allUsers"] });
      void queryClient.invalidateQueries({ queryKey: ["followers"] });
      void queryClient.invalidateQueries({ queryKey: ["following"] });
    },
  });
}

export function useMarkNotificationRead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (notifId: bigint) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.markNotificationAsRead(notifId);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      toUser,
      content,
    }: {
      toUser: import("@icp-sdk/core/principal").Principal;
      content: string;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.sendMessage(toUser, content);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["conversation", variables.toUser.toString()],
      });
      void queryClient.invalidateQueries({ queryKey: ["allConversations"] });
    },
  });
}

export function useConversation(withUserId: string | undefined) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["conversation", withUserId],
    queryFn: async () => {
      if (!actor || !withUserId) return [];
      return [];
    },
    enabled: !!actor && !isFetching && !!withUserId,
  });
}

export function useCreateStory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: StoryContent) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.createStory(content);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["allActiveStories"] });
    },
  });
}
