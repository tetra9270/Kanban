# KanbanCraft

A production-quality Kanban Board application built with React Native, Expo, and TypeScript.

## Features

- **Project Management**: Create and view projects with progress tracking.
- **Kanban Board**: Drag and drop tasks between columns (To Do, In Progress, Done).
- **Task Management**: Create, edit, delete tasks with details (Title, Description, Due Date).
- **Image Attachments**: Upload images to tasks using device media library.
- **Persistence**: All data is persisted locally using `redux-persist` and `AsyncStorage`.
- **Animations**: Smooth 60fps animations using `react-native-reanimated` (Progress bars, Drag & Drop, Screen transitions).
- **Fake Server Sync**: Simulates network latency when updating data.

## Bonus Features
- **Deep Linking**: Supports `kanbancraft://` URLs.
- **Image Picker**: Native interaction for file uploads.
- **Custom Drag & Drop**: Built from scratch using Gesture Handler and Reanimated for maximum control.

## Stack

- **Core**: Expo (Latest), React Native, TypeScript
- **State**: Redux Toolkit + Redux Persist
- **Navigation**: React Navigation (Stack)
- **UI/Animation**: Reanimated v3, Gesture Handler
- **Storage**: AsyncStorage

## Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the App**
   ```bash
   npx expo start
   ```

3. **Run on Device**
   - Scan the QR code with Expo Go (Android/iOS).
   - Or press 'a' for Android Emulator, 'i' for iOS Simulator.

## Architecture

- `src/store`: Redux slices (`projectsSlice`, `tasksSlice`) and types.
- `src/screens`: Main feature screens.
- `src/components`: Reusable UI components.
- `src/services`: API simulation.
