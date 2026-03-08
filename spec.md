# Pixora

## Current State
Fresh project with no existing backend or frontend code. Only scaffolding exists.

## Requested Changes (Diff)

### Add
- **User profiles**: display name, username, bio, avatar (initials-based), follower/following counts
- **Post feed**: create text + optional image URL posts, like posts, view posts in chronological feed
- **Follow system**: follow/unfollow users, see followers and following lists
- **Explore page**: browse all users and recent posts
- **Notifications**: like and follow notifications list
- **Direct messages**: send and view messages between users
- **Stories**: create and view short-lived story entries per user
- **Sample content**: pre-loaded users, posts, follows, and messages so the app feels populated on first load
- **Navigation**: bottom nav bar (mobile-first) with Home, Explore, Create, Notifications, Profile tabs

### Modify
- None

### Remove
- None

## Implementation Plan
1. Backend: users, posts, follows, likes, messages, notifications, stories actors with CRUD methods
2. Frontend: bottom nav layout, Home feed, Explore, Create post modal, Notifications list, Profile page, DM inbox + thread, Stories bar
3. Sample data seeded on first load via frontend constants
