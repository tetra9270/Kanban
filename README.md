# KanbanCraft

A high-performance Project Management application built with React Native (Expo) & TypeScript.

## 📱 Features

### **Screen 1: Project List**
- **Project Stats**: Shows total tasks and completion percentage.
- **Animated Progress Bars**: Visual progress tracking using Reanimated 3.
- **Floating Action Button**: "➕ Add Project" with custom shadow and gradient.
- **Optimized Performance**: Implemented with `FlatList`, `React.memo`, and `useCallback` to ensure 0 unnecessary re-renders.

### **Screen 2: Kanban Board**
- **Drag & Drop**: Fluid 60fps gesture-based dragging using `react-native-gesture-handler` and `reanimated`.
- **Kanban Columns**: "To Do", "In Progress", "Done".
- **Real-time Updates**: Moving a card instantly updates the project progress % and persists to storage.
- **Column Hover**: Columns highlight when a task is dragged over them.

### **Screen 3: Task Details**
- **Full Editing**: Edit Title, Description, and Due Date.
- **Image Attachments**: Upload and view images (Expo Image Picker).
- **Fade Animation**: Smooth entry transition for the details screen.

---

## 🚀 Bonus Features (Implemented)
1.  **Dark Mode 🌙**: Fully themed UI with a toggle switch, using a custom `ThemeContext`.
2.  **Lottie Splash Screen 🎬**: Animated intro with "Kanban" text fade-in.
3.  **Search & Filters 🔍**: Real-time filtering in both Project List and My Tasks.
4.  **Native Module Integration 📱**:
    *   **Haptics**: Custom vibration patterns on actions.
    *   **Storage Check**: Reads device free disk space (Native Module requirement).
5.  **Offline Persistence 💾**: All data is saved automatically using `AsyncStorage`.

---

## 🛠 Tech Stack
*   **Core**: React Native, Expo SDK 54, TypeScript
*   **State Management**: Redux Toolkit + Redux Persist
*   **Animations**: React Native Reanimated 3, Lottie
*   **Navigation**: React Navigation (Stack)
*   **Styling**: StyleSheet + Linear Gradient
*   **Architecture**: Modular `src/` folder structure (slices, hooks, components, services).

---

## 🏃 Setup Instructions

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/tetra9270/Kanban.git
    cd Kanban
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run the App**
    ```bash
    npx expo start -c
    ```
    *   Press `a` for Android Emulator.
    *   Press `i` for iOS Simulator.
    *   Scan QR code with Expo Go on physical device.

---

## 📂 Architecture
```
src/
  ├── components/   # Reusable UI (Card, Button, ProgressBar)
  ├── screens/      # Main Screens (Projects, Board, Details)
  ├── navigation/   # Stack & Tab Navigators
  ├── store/        # Redux Slices (projects, tasks)
  ├── services/     # Fake API & Storage logic
  ├── hooks/        # Custom Hooks (useTheme, useStore)
  ├── modules/      # Native Modules (Haptics, Storage)
  └── assets/       # Images & Animations
```
