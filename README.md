# 🛒 BuyList - Shopping List App

A modern, intuitive React Native shopping list app built with Expo that helps you organize and track your shopping items efficiently.

<img width="634" height="1258" alt="image" src="https://github.com/user-attachments/assets/b548dd39-c1b1-4aa4-b3de-2573e7d57f92" />


## ✨ Features

### 📝 Item Management
- **Add Items**: Quickly add new items to your shopping list
- **Remove Items**: Delete items you no longer need
- **Toggle Status**: Mark items as pending ⏳ or done ✅
- **Input Validation**: Prevents adding empty or invalid items

### 🔍 Smart Filtering
- **Pending Items**: View items you still need to buy
- **Done Items**: See what you've already purchased
- **Dynamic Counts**: Real-time counters for each status

### 💾 Local Storage
- **Persistent Data**: Your list is automatically saved locally using AsyncStorage
- **Offline First**: Works completely offline - no internet required
- **Data Recovery**: Items persist between app sessions

### 🎨 User Experience
- **Clean UI**: Modern, minimalist interface
- **Visual Feedback**: Clear status indicators and icons
- **Smooth Interactions**: Responsive touch interactions
- **Empty State**: Helpful messages when lists are empty
- **Confirmation Dialogs**: Safety prompts for destructive actions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator, Android Emulator, or physical device

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd buylist
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your preferred platform**
   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

## 📱 App Flow Diagram

```mermaid
flowchart TD
    A[🚀 App Launch] --> B[📱 Home Screen]
    B --> C{📝 User Action?}

    C -->|Add Item| D[✍️ Enter Item Text]
    D --> E{🔍 Valid Input?}
    E -->|❌ No| F[⚠️ Show Alert]
    F --> D
    E -->|✅ Yes| G[💾 Save to Storage]
    G --> H[🔄 Refresh List]
    H --> B

    C -->|Toggle Status| I[🔄 Update Item Status]
    I --> J[💾 Save to Storage]
    J --> H

    C -->|Remove Item| K[🗑️ Delete Item]
    K --> L[💾 Update Storage]
    L --> H

    C -->|Filter Items| M{🔍 Filter Type?}
    M -->|⏳ Pending| N[📋 Show Pending Items]
    M -->|✅ Done| O[📋 Show Done Items]
    N --> B
    O --> B

    C -->|Clear All| P[⚠️ Confirmation Dialog]
    P -->|❌ Cancel| B
    P -->|✅ Confirm| Q[🗑️ Clear All Items]
    Q --> R[💾 Update Storage]
    R --> H

    C -->|App Background| S[💾 Auto-save State]
    S --> T[⏸️ App Minimized]
    T -->|Return| U[📱 Restore State]
    U --> B
```

## 🏗️ Architecture

### 📁 Project Structure

```
src/
├── 📱 app/
│   └── Home/                 # Main application screen
├── 🧩 components/
│   ├── Button/               # Reusable button component
│   ├── Filter/               # Status filter tabs
│   ├── Input/                # Text input component
│   ├── Item/                 # Individual list item
│   └── StatusIcon/           # Visual status indicators
├── 💾 storage/
│   └── itemsStorage.ts       # AsyncStorage operations
└── 📋 types/
    ├── FilterStatus.ts       # Status enum definitions
    └── Items.ts              # Item type definitions
```

### 🔧 Core Components

#### 🏠 Home Component (`src/app/Home/index.tsx`)
The main application screen that orchestrates all functionality:
- **State Management**: Manages items, input values, and filter status
- **CRUD Operations**: Handles create, read, update, delete operations
- **UI Coordination**: Coordinates between all child components

#### 💾 Storage Layer (`src/storage/itemsStorage.ts`)
Provides abstracted storage operations:
- `get()`: Retrieve all items from storage
- `save()`: Save items array to storage
- `remove()`: Delete specific item by ID
- `updateStatus()`: Update item status (pending/done)

#### 📋 Item Component (`src/components/Item/index.tsx`)
Displays individual shopping list items with:
- Status indicator (pending/done)
- Item description
- Toggle status action
- Remove item action

#### 🔍 Filter Component (`src/components/Filter/index.tsx`)
Provides status-based filtering:
- Pending items filter
- Done items filter
- Active state indication

## 💾 Data Structure

### Item Object
```typescript
type Items = {
  id: string;           // Unique identifier (timestamp)
  description: string;  // Item description
  status: FilterStatus; // 'pending' | 'done'
}
```

### Filter Status
```typescript
enum FilterStatus {
  PENDING = 'pending',
  DONE = 'done'
}
```

## 🛠️ Technologies Used

- **⚛️ React Native**: v0.81.4 - Cross-platform mobile framework
- **📱 Expo**: ~54.0.7 - Development platform and build tooling
- **📘 TypeScript**: ~5.9.2 - Type-safe JavaScript development
- **💾 AsyncStorage**: v2.2.0 - Local data persistence
- **🎨 Lucide React Native**: v0.544.0 - Beautiful icons
- **🔧 React**: v19.1.0 - UI library with hooks

## 🎯 Key Features in Detail

### ➕ Adding Items
1. Type item description in the input field
2. Press "Adicionar" button or submit
3. Item validation ensures no empty entries
4. New items default to "pending" status
5. List automatically refreshes with new item

### ✅ Managing Item Status
- **Pending ⏳**: Items you still need to buy
- **Done ✅**: Items you've already purchased
- **Toggle**: Tap any item to change its status
- **Filter**: Switch between pending and done views

### 🗑️ Removing Items
- Individual removal: Use the remove button on each item
- Bulk removal: "Limpar" button clears all items (with confirmation)
- Confirmation dialogs prevent accidental deletions

### 💾 Data Persistence
- All data stored locally using AsyncStorage
- Automatic save after every operation
- No data loss between app sessions
- Works completely offline

## 🔄 App Lifecycle

1. **Launch**: App loads and fetches stored items
2. **Interaction**: User performs CRUD operations
3. **Storage**: Each operation automatically saves to AsyncStorage
4. **Background**: State maintained when app is minimized
5. **Restore**: Previous state restored when app returns to foreground

## 🚦 Error Handling

The app includes comprehensive error handling:
- **Storage Errors**: Graceful handling of AsyncStorage failures
- **Validation Errors**: User-friendly messages for invalid input
- **Network Independence**: No network dependency eliminates connection errors
- **Recovery**: App continues functioning even after non-critical errors

## 🎨 UI/UX Highlights

- **Responsive Design**: Adapts to different screen sizes
- **Visual Feedback**: Clear status indicators and animations
- **Accessibility**: Semantic components and proper touch targets
- **Performance**: Optimized FlatList rendering for large lists
- **Intuitive Flow**: Logical user journey with minimal cognitive load

## 📱 Platform Support

- **iOS**: Full native iOS support
- **Android**: Full native Android support
- **Web**: Progressive Web App capabilities via Expo Web

## 🔮 Future Enhancements

Potential features for future versions:
- 📂 Categories and tags
- 🔍 Search functionality
- 📊 Shopping history and analytics
- 🔄 Cloud synchronization
- 🛍️ Store integration
- 📱 Widget support
- 🎨 Customizable themes
- 📤 Export/import functionality

---

Built with ❤️ using React Native and Expo
