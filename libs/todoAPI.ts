import { supabase } from "./supabase";
import { TodoList } from "./types";

// Helper: Supabase DTO'yu TodoList'e dönüştür
const mapSupabaseTodoToTodoList = (supabaseTodo: any): TodoList => ({
  id: supabaseTodo.id,
  title: supabaseTodo.title,
  label: supabaseTodo.label,
  date: new Date(supabaseTodo.created_at).toLocaleDateString("tr-TR"),
  dueDate: supabaseTodo.due_date, // Map newly added column
  backgroundColor: supabaseTodo.background_color,
  isPinned: supabaseTodo.is_pinned,
  items:
    supabaseTodo.items
      ?.sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) // Ascending (Oldest first)
      .map((item: any) => ({
        id: item.id,
        text: item.title,
        completed: item.complete,
      })) || [],
});

export const todoAPI = {
  /**
   * Yardımcı: Mevcut oturumdaki kullanıcı ID'sini al
   */
  async getCurrentUserId(): Promise<string> {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error || !session?.user) {
      throw new Error("User not authenticated");
    }

    return session.user.id;
  },

  /**
   * Tüm todos'u getir (sadece o anki kullanıcının)
   */
  async fetchTodos(searchQuery?: string): Promise<TodoList[]> {
    try {
      const userId = await this.getCurrentUserId();

      let query = supabase
        .from("todos")
        .select("*, items:todo_items(*)") // İlişkisel veri çekme
        .eq("user_id", userId)
        .order("is_pinned", { ascending: false })
        .order("created_at", { ascending: false }); // Descending (Newest first)

      if (searchQuery) {
        query = query.ilike("title", `%${searchQuery}%`);
      }

      const { data, error } = await query;

      if (error) throw error;
      
      // Items sıralaması: oluşturulma tarihine göre (opsiyonel, veritabanında da yapılabilir)
      // Sorting is now handled in mapSupabaseTodoToTodoList
      const todos = data?.map(mapSupabaseTodoToTodoList) || [];
      return todos;

    } catch (error) {
      console.error("Error fetching todos:", error);
      throw error;
    }
  },

  /**
   * Tek todo getir
   */
  async fetchTodo(id: string): Promise<TodoList | null> {
    try {
      const userId = await this.getCurrentUserId();

      const { data, error } = await supabase
        .from("todos")
        .select("*, items:todo_items(*)")
        .eq("id", id)
        .eq("user_id", userId)
        .single();

      if (error) throw error;
      return data ? mapSupabaseTodoToTodoList(data) : null;
    } catch (error) {
      console.error("Error fetching todo:", error);
      throw error;
    }
  },

  /**
   * Yeni todo ekle
   */
  async addTodo(todo: Omit<TodoList, "id" | "date">): Promise<TodoList> {
    try {
      const userId = await this.getCurrentUserId();

      // 1. Todo ana kaydını oluştur
      const { data: newTodo, error: todoError } = await supabase
        .from("todos")
        .insert([
          {
            user_id: userId,
            title: todo.title,
            label: todo.label,
            background_color: todo.backgroundColor,
            is_pinned: todo.isPinned,
            due_date: todo.dueDate, // Add to insert
          },
        ])
        .select()
        .single();

      if (todoError) throw todoError;

      // 2. Varsa items ekle
      if (todo.items && todo.items.length > 0) {
        const baseTime = new Date().getTime();
        const itemsToInsert = todo.items.map((item, index) => ({
          todo_id: newTodo.id,
          title: item.text,
          complete: item.completed,
          created_at: new Date(baseTime + index * 10).toISOString(), // Stagger by 10ms
        }));

        const { error: itemsError } = await supabase
          .from("todo_items")
          .insert(itemsToInsert);

        if (itemsError) throw itemsError;
      }

      // 3. Güncel veriyi (items ile birlikte) geri döndür
      return this.fetchTodo(newTodo.id) as Promise<TodoList>;
    } catch (error) {
      console.error("Error adding todo:", error);
      throw error;
    }
  },

  /**
   * Todo'yu güncelle
   */
  async updateTodo(
    id: string,
    updates: Partial<Omit<TodoList, "id" | "date">>,
  ): Promise<TodoList> {
    try {
      const userId = await this.getCurrentUserId();
      const updateData: any = {};

      if (updates.title !== undefined) updateData.title = updates.title;
      if (updates.label !== undefined) updateData.label = updates.label;
      if (updates.backgroundColor !== undefined)
        updateData.background_color = updates.backgroundColor;
      if (updates.isPinned !== undefined)
        updateData.is_pinned = updates.isPinned;
      if (updates.dueDate !== undefined)
        updateData.due_date = updates.dueDate;
        
      updateData.updated_at = new Date().toISOString();

      const { error } = await supabase
        .from("todos")
        .update(updateData)
        .eq("id", id)
        .eq("user_id", userId);

      if (error) throw error;
      
      // Not: items güncellemesi bu metod üzerinden yapılmıyor artık, her item işlemi kendi metodunu kullanıyor.
      // Eğer toplu item güncellemesi gerekiyorsa burada implemente edilebilir ancak şu anki yapıda gerek yok.

      return (await this.fetchTodo(id)) as TodoList;
    } catch (error) {
      console.error("Error updating todo:", error);
      throw error;
    }
  },

  /**
   * Todo sil
   */
  async deleteTodo(id: string): Promise<void> {
    try {
      const userId = await this.getCurrentUserId();

      const { error } = await supabase
        .from("todos")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);

      if (error) throw error;
    } catch (error) {
      console.error("Error deleting todo:", error);
      throw error;
    }
  },

  /**
   * Todo'da item toggle et
   */
  async toggleItem(todoId: string, itemId: string): Promise<TodoList> {
    try {
        // Önce mevcut item'ın durumunu öğrenmek lazım veya direkt veritabanında tersine çevirebiliriz ama 
        // Supabase'de direkt toggle SQL'i yoksa fetch+update yaparız.
        // Daha basit: UI'dan gelen isteği direkt yansıtacak şekilde değil de, burada logic kuralım.
        
        // 1. Item'ı bul
        const { data: item, error: fetchError } = await supabase
            .from("todo_items")
            .select("complete")
            .eq("id", itemId)
            .eq("todo_id", todoId) // Güvenlik kontrolü (todo_id eşleşmeli)
            .single();
            
        if (fetchError) throw fetchError;

        // 2. Güncelle
        const { error: updateError } = await supabase
            .from("todo_items")
            .update({ complete: !item.complete })
            .eq("id", itemId);

        if (updateError) throw updateError;

        return (await this.fetchTodo(todoId)) as TodoList;
    } catch (error) {
      console.error("Error toggling item:", error);
      throw error;
    }
  },

  /**
   * Todo'ya item ekle
   */
  async addItem(todoId: string, text: string = ""): Promise<TodoList> {
    try {
      const { error } = await supabase
        .from("todo_items")
        .insert([{
            todo_id: todoId,
            title: text,
            complete: false
        }]);

      if (error) throw error;
      return (await this.fetchTodo(todoId)) as TodoList;
    } catch (error) {
      console.error("Error adding item:", error);
      throw error;
    }
  },

  /**
   * Todo'ya toplu item ekle
   */
  async addItems(
    todoId: string,
    items: { id: string; title: string }[],
  ): Promise<TodoList> {
    try {
      if (items.length === 0) return (await this.fetchTodo(todoId)) as TodoList;

      const baseTime = new Date().getTime();
      const itemsToInsert = items.map((item, index) => ({
        id: item.id,
        todo_id: todoId,
        title: item.title,
        complete: false,
        created_at: new Date(baseTime + index * 10).toISOString(), // Stagger by 10ms
      }));

      const { error } = await supabase.from("todo_items").insert(itemsToInsert);

      if (error) throw error;
      return (await this.fetchTodo(todoId)) as TodoList;
    } catch (error) {
      console.error("Error adding items:", error);
      throw error;
    }
  },

  /**
   * Todo'da item text güncelle
   */
  async updateItemText(
    todoId: string,
    itemId: string,
    text: string,
  ): Promise<TodoList> {
    try {
      const { error } = await supabase
        .from("todo_items")
        .update({ title: text })
        .eq("id", itemId)
        .eq("todo_id", todoId);

      if (error) throw error;

      return (await this.fetchTodo(todoId)) as TodoList;
    } catch (error) {
      console.error("Error updating item text:", error);
      throw error;
    }
  },

  /**
   * Todo'yu sabitle/çöz
   */
  async togglePin(id: string, isPinned: boolean): Promise<TodoList> {
    try {
      return this.updateTodo(id, { isPinned });
    } catch (error) {
      console.error("Error toggling pin:", error);
      throw error;
    }
  },

  /**
   * Todo item sil
   */
  async deleteItem(todoId: string, itemId: string): Promise<TodoList> {
    try {
      const { error } = await supabase
        .from("todo_items")
        .delete()
        .eq("id", itemId)
        .eq("todo_id", todoId);

      if (error) throw error;
      return (await this.fetchTodo(todoId)) as TodoList;
    } catch (error) {
      console.error("Error deleting item:", error);
      throw error;
    }
  },
};
