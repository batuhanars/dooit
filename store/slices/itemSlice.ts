import { StateCreator } from "zustand";
import { ItemSlice, TodoState } from "../../libs/types";
import { todoAPI } from "../../libs/todoAPI";

export const createItemSlice: StateCreator<
  TodoState,
  [],
  [],
  ItemSlice
> = (set, get) => ({
  addItem: async (todoId, text = "") => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.addItem(todoId, text);
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Add item error:", error);
      throw error;
    }
  },

  addItems: async (todoId, items) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.addItems(todoId, items);
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Add items error:", error);
      throw error;
    }
  },

  toggleItem: async (todoId, itemId) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.toggleItem(todoId, itemId);
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Toggle item error:", error);
      throw error;
    }
  },

  updateItemText: async (todoId, itemId, text) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.updateItemText(todoId, itemId, text);
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Update item text error:", error);
      throw error;
    }
  },

  deleteItem: async (todoId, itemId) => {
    try {
      set({ error: null });
      const updatedTodo = await todoAPI.deleteItem(todoId, itemId);
      set((state) => ({
        todos: state.todos.map((todo) =>
          todo.id === todoId ? updatedTodo : todo
        ),
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      set({ error: errorMessage });
      console.error("Delete item error:", error);
      throw error;
    }
  },
});
