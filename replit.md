# TeamChat - Mobile Team Communication App

## Overview
TeamChat is a mobile team communication application built with React Native and Expo. It allows team members to chat in real-time, view team member status, and manage their profile settings.

## Current State
- **Version:** 1.0.0
- **Status:** MVP Complete
- **Last Updated:** December 2024

## Features
- User authentication with simple name-based login
- Real-time chat conversations with team members
- Team member directory with online/offline status
- Profile management with display name customization
- Settings for notifications and privacy
- Local data persistence with AsyncStorage
- Simulated auto-reply responses for demo purposes

## Project Architecture

### Directory Structure
```
/
├── App.tsx                 # Root app component with navigation
├── app.json               # Expo configuration
├── assets/images/         # App icons and splash screen
├── components/            # Reusable UI components
│   ├── Avatar.tsx         # User avatar with initials
│   ├── Button.tsx         # Animated button component
│   ├── ChatPreviewCard.tsx # Chat list item
│   ├── EmptyState.tsx     # Empty state display
│   ├── ErrorBoundary.tsx  # Error handling wrapper
│   ├── ErrorFallback.tsx  # Error UI display
│   ├── FloatingActionButton.tsx # FAB for new chat
│   ├── HeaderTitle.tsx    # Custom header with logo
│   ├── MessageBubble.tsx  # Chat message display
│   ├── MessageInput.tsx   # Chat input bar
│   ├── TeamMemberCard.tsx # Team member list item
│   └── ...                # Other shared components
├── constants/theme.ts     # Design tokens and colors
├── context/
│   └── AuthContext.tsx    # Authentication state management
├── hooks/                 # Custom React hooks
├── navigation/            # React Navigation setup
│   ├── AuthStackNavigator.tsx
│   ├── ChatsStackNavigator.tsx
│   ├── MainTabNavigator.tsx
│   ├── ProfileStackNavigator.tsx
│   └── TeamStackNavigator.tsx
├── screens/               # App screens
│   ├── LoginScreen.tsx
│   ├── ChatsScreen.tsx
│   ├── ChatDetailScreen.tsx
│   ├── NewChatScreen.tsx
│   ├── TeamScreen.tsx
│   ├── ProfileScreen.tsx
│   └── SettingsScreen.tsx
├── storage/
│   └── chatStorage.ts     # AsyncStorage data management
└── types/
    └── chat.ts            # TypeScript interfaces
```

### Key Technologies
- React Native with Expo SDK 54
- React Navigation 7 for routing
- AsyncStorage for local persistence
- React Native Reanimated for animations
- TypeScript for type safety

### Design System
- iOS 26 Liquid Glass-inspired interface
- Primary color: #007AFF (iOS blue)
- Frosted glass effects with blur
- Spring animations for interactive elements
- Consistent spacing and typography tokens

## User Preferences
- No emojis in the app
- Clean, professional design
- Mobile-first experience

## Running the App
1. Start with `npm run dev`
2. Scan QR code with Expo Go (iOS/Android)
3. Or open web version at localhost:8081

## Recent Changes
- Initial MVP implementation
- Created authentication flow
- Built chat functionality with auto-replies
- Implemented team member directory
- Added profile and settings management
