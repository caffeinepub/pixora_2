import Time "mo:core/Time";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  // TYPES
  type UserId = Principal;
  type PostId = Nat;
  type NotificationId = Nat;
  type MessageId = Nat;
  type StoryId = Nat;

  type UserProfile = {
    displayName : Text;
    username : Text;
    bio : Text;
    avatarColor : Text;
  };

  type Post = {
    id : PostId;
    author : UserId;
    content : Text;
    imageUrl : ?Text;
    timestamp : Time.Time;
  };

  type Notification = {
    id : NotificationId;
    fromUser : UserId;
    toUser : UserId;
    notifType : { #like; #follow };
    postId : ?PostId;
    isRead : Bool;
    timestamp : Time.Time;
  };

  type Message = {
    id : MessageId;
    fromUser : UserId;
    toUser : UserId;
    content : Text;
    timestamp : Time.Time;
  };

  type StoryContent = {
    text : ?Text;
    imageUrl : ?Text;
  };

  type Story = {
    id : StoryId;
    author : UserId;
    content : StoryContent;
    timestamp : Time.Time;
    expiresAt : Time.Time;
  };

  // COUNTERS
  var postCounter = 0;
  var notificationCounter = 0;
  var messageCounter = 0;
  var storyCounter = 0;

  // STATE
  let userProfiles = Map.empty<UserId, UserProfile>();
  let posts = Map.empty<PostId, Post>();
  let userLikes = Map.empty<UserId, Set.Set<PostId>>();
  let followers = Map.empty<UserId, Set.Set<UserId>>();
  let notifications = Map.empty<UserId, [Notification]>();
  let messages = Map.empty<UserId, [Message]>();
  let stories = Map.empty<UserId, [Story]>();

  // AUTHORIZATION
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  module Post {
    public func compare(post1 : Post, post2 : Post) : Order.Order {
      Int.compare(post2.timestamp, post1.timestamp);
    };
  };

  // REQUIRED PROFILE FUNCTIONS FOR FRONTEND
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : UserId) : async ?UserProfile {
    // Anyone can view profiles, but only owner or admin can view if profile is private
    userProfiles.get(user);
  };

  // USER FUNCTIONS
  public shared ({ caller }) func createOrUpdateProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create or update profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getAllUsers() : async [UserProfile] {
    // Anyone including guests can view all users
    userProfiles.values().toArray();
  };

  public query ({ caller }) func getUserByUsername(username : Text) : async ?UserProfile {
    // Anyone including guests can search by username
    for (profile in userProfiles.values()) {
      if (profile.username == username) {
        return ?profile;
      };
    };
    null;
  };

  // POST FUNCTIONS
  public shared ({ caller }) func createPost(content : Text, imageUrl : ?Text) : async Post {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create posts");
    };
    let post : Post = {
      id = postCounter;
      author = caller;
      content;
      imageUrl;
      timestamp = Time.now();
    };
    posts.add(postCounter, post);
    postCounter += 1;
    post;
  };

  public query ({ caller }) func getAllPosts() : async [Post] {
    // Anyone including guests can view all posts
    posts.values().toArray().sort();
  };

  public query ({ caller }) func getPostsByUser(user : UserId) : async [Post] {
    // Anyone including guests can view posts by user
    posts.values().toArray().filter(
      func(post) { post.author == user }
    ).sort();
  };

  public shared ({ caller }) func toggleLike(postId : PostId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like posts");
    };
    if (not posts.containsKey(postId)) {
      Runtime.trap("Post does not exist");
    };
    let currentLikes = switch (userLikes.get(caller)) {
      case (null) { Set.empty<PostId>() };
      case (?likes) { likes };
    };
    if (currentLikes.contains(postId)) {
      currentLikes.remove(postId);
    } else {
      currentLikes.add(postId);
    };
    userLikes.add(caller, currentLikes);
  };

  public query ({ caller }) func getLikeCount(postId : PostId) : async Nat {
    // Anyone including guests can view like counts
    if (not posts.containsKey(postId)) { Runtime.trap("Post does not exist") };
    var count = 0;
    for (likes in userLikes.values()) {
      if (likes.contains(postId)) {
        count += 1;
      };
    };
    count;
  };

  // FOLLOW FUNCTIONS
  public shared ({ caller }) func followUser(userToFollow : UserId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can follow others");
    };
    if (caller == userToFollow) {
      Runtime.trap("Cannot follow yourself");
    };
    let currentFollowers = switch (followers.get(userToFollow)) {
      case (null) { Set.empty<UserId>() };
      case (?follows) { follows };
    };
    currentFollowers.add(caller);
    followers.add(userToFollow, currentFollowers);
  };

  public shared ({ caller }) func unfollowUser(userToUnfollow : UserId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unfollow others");
    };
    let currentFollowers = switch (followers.get(userToUnfollow)) {
      case (null) { Set.empty<UserId>() };
      case (?follows) { follows };
    };
    currentFollowers.remove(caller);
    followers.add(userToUnfollow, currentFollowers);
  };

  public query ({ caller }) func getFollowers(user : UserId) : async [UserId] {
    // Anyone including guests can view followers
    switch (followers.get(user)) {
      case (null) { [] };
      case (?follows) { follows.toArray() };
    };
  };

  public query ({ caller }) func getFollowing(user : UserId) : async [UserId] {
    // Anyone including guests can view following list
    var following : [UserId] = [];
    for ((followedUser, userFollowers) in followers.entries()) {
      if (userFollowers.contains(user)) {
        following := following.concat([followedUser]);
      };
    };
    following;
  };

  public query ({ caller }) func isFollowing(targetUser : UserId) : async Bool {
    // Anyone including guests can check follow status
    if (caller.isAnonymous()) { 
      false 
    } else {
      switch (followers.get(targetUser)) {
        case (null) { false };
        case (?follows) { follows.contains(caller) };
      };
    };
  };

  // NOTIFICATION FUNCTIONS
  public shared ({ caller }) func createNotification(fromUser : UserId, toUser : UserId, notifType : { #like; #follow }, postId : ?PostId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create notifications");
    };
    // Verify caller is the fromUser (users can only create notifications from themselves)
    if (caller != fromUser) {
      Runtime.trap("Unauthorized: Can only create notifications from yourself");
    };
    let notification : Notification = {
      id = notificationCounter;
      fromUser;
      toUser;
      notifType;
      postId;
      isRead = false;
      timestamp = Time.now();
    };
    notificationCounter += 1;
    let currentNotifications = switch (notifications.get(toUser)) {
      case (null) { [] };
      case (?notifs) { notifs };
    };
    notifications.add(toUser, currentNotifications.concat([notification]));
  };

  public shared ({ caller }) func markNotificationAsRead(notificationId : NotificationId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark notifications as read");
    };
    let currentNotifications = switch (notifications.get(caller)) {
      case (null) { [] };
      case (?notifs) { notifs };
    };
    let updatedNotifications = currentNotifications.map(
      func(notif) {
        if (notif.id == notificationId) {
          {
            id = notif.id;
            fromUser = notif.fromUser;
            toUser = notif.toUser;
            notifType = notif.notifType;
            postId = notif.postId;
            isRead = true;
            timestamp = notif.timestamp;
          };
        } else {
          notif;
        };
      }
    );
    notifications.add(caller, updatedNotifications);
  };

  public query ({ caller }) func getNotifications() : async [Notification] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve notifications");
    };
    switch (notifications.get(caller)) {
      case (null) { [] };
      case (?notifs) { notifs };
    };
  };

  // MESSAGE FUNCTIONS
  public shared ({ caller }) func sendMessage(toUser : UserId, content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };
    let message : Message = {
      id = messageCounter;
      fromUser = caller;
      toUser;
      content;
      timestamp = Time.now();
    };
    messageCounter += 1;
    let currentMessages = switch (messages.get(caller)) {
      case (null) { [] };
      case (?msgs) { msgs };
    };
    messages.add(caller, currentMessages.concat([message]));
    let recipientMessages = switch (messages.get(toUser)) {
      case (null) { [] };
      case (?msgs) { msgs };
    };
    messages.add(toUser, recipientMessages.concat([message]));
  };

  public query ({ caller }) func getConversation(withUser : UserId) : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve conversations");
    };
    let currentMessages = switch (messages.get(caller)) {
      case (null) { [] };
      case (?msgs) { msgs };
    };
    currentMessages.filter(
      func(msg) {
        (msg.fromUser == caller and msg.toUser == withUser) or
        (msg.fromUser == withUser and msg.toUser == caller)
      }
    );
  };

  public query ({ caller }) func getAllConversations() : async [UserId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can retrieve conversations");
    };
    let currentMessages = switch (messages.get(caller)) {
      case (null) { [] };
      case (?msgs) { msgs };
    };
    let uniqueUsers = Set.empty<UserId>();
    for (msg in currentMessages.values()) {
      if (msg.fromUser == caller) {
        uniqueUsers.add(msg.toUser);
      } else {
        uniqueUsers.add(msg.fromUser);
      };
    };
    uniqueUsers.toArray();
  };

  // STORY FUNCTIONS
  public shared ({ caller }) func createStory(content : StoryContent) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create stories");
    };
    let story : Story = {
      id = storyCounter;
      author = caller;
      content;
      timestamp = Time.now();
      expiresAt = Time.now() + (24 * 60 * 60 * 1000000000);
    };
    storyCounter += 1;
    let currentStories = switch (stories.get(caller)) {
      case (null) { [] };
      case (?s) { s };
    };
    stories.add(caller, currentStories.concat([story]));
  };

  public query ({ caller }) func getActiveStories(user : UserId) : async [Story] {
    // Anyone including guests can view active stories
    switch (stories.get(user)) {
      case (null) { [] };
      case (?s) {
        s.filter(
          func(story) { story.expiresAt > Time.now() }
        );
      };
    };
  };

  public query ({ caller }) func getAllActiveStories() : async [(UserId, [Story])] {
    // Anyone including guests can view all active stories
    let result = stories.toArray();
    result.map<(UserId, [Story]), (UserId, [Story])>(
      func((user, storiesArray)) {
        let filteredStories = storiesArray.filter(
          func(story) { story.expiresAt > Time.now() }
        );
        (user, filteredStories);
      }
    );
  };
};
