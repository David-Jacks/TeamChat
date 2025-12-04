# Team Chat App - Design Guidelines

## Architecture Decisions

### Authentication
**Auth Required** - This app involves multiple users, team collaboration, and real-time message syncing.

**Implementation:**
- **Primary Auth:** Apple Sign-In (iOS) + Google Sign-In (Android/cross-platform)
- **Mock auth flow** in prototype using local state
- **Login/Signup Screens:**
  - SSO buttons with brand colors
  - Privacy policy & Terms of Service links (placeholder URLs)
  - Clean, minimal design with app branding
- **Account Management:**
  - Log out option in Profile settings (with confirmation alert)
  - Delete account nested under Settings > Account > Delete Account (double confirmation required)

### Navigation Architecture
**Tab Navigation** (4 tabs + Floating Action Button)

**Tab Structure:**
1. **Chats** - List of all conversations (default/home)
2. **Team** - Team member directory with online status
3. **Create (FAB)** - Floating action button to start new chat
4. **Profile** - User settings and account management

**Rationale:** The app has 4 distinct feature areas (Chats, Team, Create, Profile), warranting a tab bar with FAB for the core action (creating new chats).

---

## Screen Specifications

### 1. Chats Screen (Home)
**Purpose:** View and access all active conversations

**Layout:**
- **Header:** Custom transparent header
  - Left: None
  - Title: "Chats" (large, bold)
  - Right: Search icon button
- **Main Content:** Scrollable list (FlatList)
  - Chat preview cards showing:
    - Team member avatar (left)
    - Name and last message preview
    - Timestamp (right, gray text)
    - Unread badge (if applicable)
  - Empty state: "No chats yet. Tap + to start chatting"
- **Safe Area Insets:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

**Components:** SearchBar (modal), List, Avatar, Badge, EmptyState

---

### 2. Chat Detail Screen (Conversation)
**Purpose:** Real-time messaging with a team member

**Layout:**
- **Header:** Default navigation header (non-transparent)
  - Left: Back button
  - Title: Team member name
  - Right: Info icon (leads to conversation settings)
- **Main Content:** Inverted scrollable list (FlatList)
  - Message bubbles:
    - Sent messages: Right-aligned, primary color background
    - Received messages: Left-aligned, gray background
    - Include timestamp below each message
    - Avatar for received messages only
- **Footer:** Fixed message input bar
  - Text input field (expandable for multi-line)
  - Send button (icon, disabled when empty)
- **Safe Area Insets:**
  - Top: Spacing.xl
  - Bottom: insets.bottom + Spacing.xl (for input bar container)

**Components:** MessageBubble, Avatar, TextInput, IconButton

**Navigation:** Stack screen within Chats tab, pushed from chat preview

---

### 3. Team Screen
**Purpose:** View all team members and their online status

**Layout:**
- **Header:** Custom transparent header
  - Left: None
  - Title: "Team" (large, bold)
  - Right: None
- **Main Content:** Scrollable list (FlatList)
  - Team member cards showing:
    - Avatar with online status indicator (green dot overlay)
    - Display name
    - Role/title (if available, gray text)
    - Tap to view profile or start chat
  - Section headers: "Online" and "Offline"
- **Safe Area Insets:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

**Components:** List, Avatar, StatusIndicator, SectionHeader

---

### 4. Create Chat Modal (FAB action)
**Purpose:** Start a new conversation with a team member

**Layout:**
- **Native Modal Screen** (slides up from bottom)
- **Header:** Default navigation header
  - Left: Cancel button
  - Title: "New Chat"
  - Right: None
- **Main Content:** Scrollable list of team members
  - Search bar at top
  - Selectable team member list (same design as Team screen)
  - Tap member to create chat and navigate to Chat Detail
- **Safe Area Insets:**
  - Top: Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

**Components:** SearchBar, List, Avatar, StatusIndicator

---

### 5. Profile Screen
**Purpose:** User settings and account management

**Layout:**
- **Header:** Custom transparent header
  - Left: None
  - Title: "Profile" (large, bold)
  - Right: None
- **Main Content:** Scrollable form (ScrollView)
  - User avatar (large, center-aligned, tappable to change)
  - Display name field
  - Email (read-only, from auth)
  - Preferences section:
    - Notifications toggle
    - Theme toggle (light/dark)
  - Account section:
    - Log out button
    - Settings button → leads to Settings screen
- **Safe Area Insets:**
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

**Components:** Avatar, TextInput, Switch, Button, SectionHeader

---

### 6. Settings Screen
**Purpose:** Advanced app settings and account management

**Layout:**
- **Header:** Default navigation header
  - Left: Back button
  - Title: "Settings"
  - Right: None
- **Main Content:** Scrollable list (ScrollView)
  - Grouped settings sections:
    - Notifications (with toggles)
    - Privacy
    - Account → Delete Account (destructive red text)
- **Safe Area Insets:**
  - Top: Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

**Components:** List, Switch, Pressable

**Navigation:** Stack screen from Profile

---

## Design System

### Color Palette
- **Primary:** #007AFF (iOS blue, for sent messages and key actions)
- **Secondary:** #F2F2F7 (light gray, for received message bubbles)
- **Background:** #FFFFFF (white)
- **Surface:** #F9F9F9 (subtle gray for cards)
- **Text Primary:** #000000
- **Text Secondary:** #8E8E93 (gray for timestamps, subtitles)
- **Success/Online:** #34C759 (green for online status)
- **Destructive:** #FF3B30 (red for delete actions)
- **Border:** #E5E5EA (light gray dividers)

### Typography
- **Header Large:** 34pt, Bold, Text Primary
- **Header Default:** 17pt, Semibold, Text Primary
- **Body:** 17pt, Regular, Text Primary
- **Caption:** 13pt, Regular, Text Secondary
- **Message Text:** 16pt, Regular (white for sent, Text Primary for received)

### Visual Design
- **Icons:** Use system icons (SF Symbols for iOS) or Feather icons from @expo/vector-icons
- **Message Bubbles:**
  - Sent: Rounded corners (16pt), primary color background, white text, right-aligned
  - Received: Rounded corners (16pt), secondary background, text primary, left-aligned
  - Max width: 75% of screen width
- **Touchable Feedback:** All pressable elements use opacity change (0.6) on press
- **FAB (Floating Action Button):**
  - Position: Bottom-right corner, 16pt from edges
  - Size: 56x56pt circle
  - Background: Primary color
  - Icon: Plus symbol (white)
  - **Shadow (REQUIRED):**
    - shadowOffset: { width: 0, height: 2 }
    - shadowOpacity: 0.10
    - shadowRadius: 2
- **Avatars:** Circular, 40pt for lists, 80pt for profile
- **Online Status Indicator:** 12pt green circle with white border, positioned bottom-right of avatar
- **Cards:** Rounded corners (12pt), subtle border (#E5E5EA, 1pt)

### Critical Assets
1. **Default Avatar Set** (6 variants):
   - Professional, minimal geometric avatars in app's color palette
   - Used for user profile customization and team member placeholders
   - Style: Abstract shapes or initials on colored backgrounds
2. **App Logo/Icon:**
   - Clean chat bubble or team-centric design
   - Used in auth screens and app icon

### Accessibility
- Minimum touch target: 44x44pt
- Color contrast ratio: 4.5:1 for text
- Support Dynamic Type for all text elements
- VoiceOver labels for all interactive elements
- Online status should not rely solely on color (include text label in accessibility hint)