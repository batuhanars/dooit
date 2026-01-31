export type Label = "İş" | "Kişisel" | "Finans" | "Diğer";

export type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

export type TodoList = {
  id: string;
  title: string;
  label: Label;
  date: string;
  dueDate?: string | null; // New field for Reminder Date
  backgroundColor: string;
  isPinned: boolean;
  items?: TodoItem[];
};

export type TabType = "all" | "pinned";

export type AppColors = {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  textSecondary: string;
  textInverted: string;
  border: string;
  accent: string;
  gray: string;
  cardYellow: string;
  cardGreen: string;
  cardPurple: string;
  cardPink: string;
};

export type DooitLogoProps = {
  size?: "small" | "large";
  color?: "black" | "white";
};

export type LabelBadgeProps = {
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export type FABProps = {
  onPress: () => void;
};

export type EmptyStateProps = {
  imageSource: any; // ImageSourcePropType but avoiding excess imports here for now
  message: string;
};

export type NewListButtonProps = {
  onPress: () => void;
};

export type TabToggleProps = {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
};

export type TodoCardProps = {
  todo: TodoList;
  onToggleItem?: (todoId: string, itemId: string) => void;
  onDelete?: (todoId: string) => void;
};

// Supabase DB Types
export type SupabaseTodoItem = {
  id: string;
  todo_id: string;
  title: string;
  complete: boolean;
  created_at: string;
};

export type SupabaseTodo = {
  id: string;
  user_id: string;
  title: string;
  label: Label;
  background_color: string;
  is_pinned: boolean;
  due_date?: string | null; // New DB Column
  created_at: string;
  updated_at: string;
  items?: SupabaseTodoItem[]; // Joined relation
};

export type CreateTodoInput = Omit<
  SupabaseTodo,
  "id" | "created_at" | "updated_at" | "items"
>;

// Auth Types
export interface User {
  id?: string;
  email?: string;
  fullName?: string;
  avatarUrl?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isRecoveryFlow: boolean;

  // Methods
  setIsAuthenticated: (value: boolean) => void;
  setHasOnboarded: (value: boolean) => void;
  setRecoveryFlow: (value: boolean) => void;
  initializeAuth: () => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendPasswordResetEmail: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
  logout: () => Promise<void>;
  // Profile Methods
  updateProfile: (fullName: string, avatarUrl?: string) => Promise<void>;
  uploadAvatar: (uri: string) => Promise<string | null>;
}

// Todo Store Slices
export interface TodoSlice {
  todos: TodoList[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchTodos: (searchQuery?: string) => Promise<void>;
  addTodo: (todo: Omit<TodoList, "id" | "date">) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  updateTodoTitle: (id: string, newTitle: string) => Promise<void>;
  updateTodoDate: (id: string, newDate: string | null) => Promise<void>;
  updateTodoLabel: (id: string, newLabel: Label) => Promise<void>;
}

export interface ItemSlice {
  // Actions
  addItem: (todoId: string, text?: string) => Promise<void>;
  addItems: (
    todoId: string,
    items: { id: string; title: string }[],
  ) => Promise<void>;
  toggleItem: (todoId: string, itemId: string) => Promise<void>;
  updateItemText: (todoId: string, itemId: string, text: string) => Promise<void>;
  deleteItem: (todoId: string, itemId: string) => Promise<void>;
}

export type TodoState = TodoSlice & ItemSlice;
