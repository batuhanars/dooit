import { create } from "zustand";
import { TodoState } from "../libs/types";
import { createTodoSlice } from "./slices/todoSlice";
import { createItemSlice } from "./slices/itemSlice";

export const useTodoStore = create<TodoState>()((...a) => ({
  ...createTodoSlice(...a),
  ...createItemSlice(...a),
}));

