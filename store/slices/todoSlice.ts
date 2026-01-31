import { StateCreator } from "zustand";
import { TodoSlice, TodoState } from "../../libs/types";
import { todoAPI } from "../../libs/todoAPI";
import { scheduleReminder, cancelReminder } from "../../libs/notification-helpers";

export const createTodoSlice: StateCreator<
  TodoState,
  [],
  [],
  TodoSlice
> = (set, get) => ({
  todos: [],
  isLoading: false,
  error: null,

  fetchTodos: async (searchQuery?: string) => {
    try {
      set({ isLoading: true, error: null });
      const todos = await todoAPI.fetchTodos(searchQuery);
      set({ todos });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      
      if (errorMessage === "User not authenticated") {
           console.log("User not authenticated, skipping fetch.");
           set({ todos: [], isLoading: false });
           return;
      }

      set({ error: errorMessage });
      console.error("Fetch todos error:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  addTodo: async (newTodo) => {
    try {
      set({ isLoading: true, error: null });
      const addedTodo = await todoAPI.addTodo(newTodo);
      
      // Schedule Notification
      await scheduleReminder(addedTodo);

      set((state) => ({
        todos: [addedTodo, ...state.todos],
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Add todo error:", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteTodo: async (id) => {
    try {
      set({ error: null });
      await todoAPI.deleteTodo(id);
      
      // Cancel Notification
      await cancelReminder(id);

      set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Delete todo error:", error);
      throw error;
    }
  },

  togglePin: async (id) => {
    try {
      set({ error: null });
      const todo = get().todos.find((t) => t.id === id);
      if (!todo) return;
      
      const updatedTodo = await todoAPI.togglePin(id, !todo.isPinned);
      set((state) => ({
        todos: state.todos.map((t) =>
          t.id === id ? updatedTodo : t
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Toggle pin error:", error);
      throw error;
    }
  },

  updateTodoTitle: async (id, newTitle) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.updateTodo(id, { title: newTitle });
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === id ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Update title error:", error);
      throw error;
    }
  },

  updateTodoDate: async (id, newDate) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.updateTodo(id, { dueDate: newDate });
      
      // Reschedule Notification
      await cancelReminder(id);
      await scheduleReminder(updatedTodo);

      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === id ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Update date error:", error);
      throw error;
    }
  },

  updateTodoLabel: async (id, newLabel) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.updateTodo(id, { label: newLabel });
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === id ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Update label error:", error);
      throw error;
    }
  },
});
