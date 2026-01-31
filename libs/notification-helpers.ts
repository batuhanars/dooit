import * as Notifications from "expo-notifications";
import { TodoList } from "./types";

// Yardımcı: Bildirim Planla
export const scheduleReminder = async (todo: TodoList) => {
  if (!todo.dueDate) return;

  const triggerDate = new Date(todo.dueDate);
  const seconds = Math.floor((triggerDate.getTime() - Date.now()) / 1000);
  // Tarih gelecekte mi kontrol et
  if (seconds <= 0) return;

  try {
      await Notifications.scheduleNotificationAsync({
          content: {
              title: "Hatırlatıcı: " + todo.title,
              body: "Görevin zamanı geldi!",
              data: { todoId: todo.id },
          },
          trigger: {
              type: "timeInterval" as any, // Enum eksikse hata almamak için any
              seconds: seconds,
              repeats: false,
          },
      });
      console.log("Notification scheduled for:", triggerDate);
  } catch (e) {
      console.error("Notification schedule error:", e);
  }
};

// Yardımcı: Bildirimi İptal Et
export const cancelReminder = async (todoId: string) => {
    try {
        const scheduled = await Notifications.getAllScheduledNotificationsAsync();
        const found = scheduled.find(n => n.content.data?.todoId === todoId);
        if (found) {
            await Notifications.cancelScheduledNotificationAsync(found.identifier);
            console.log("Notification cancelled for:", todoId);
        }
    } catch (e) {
        console.error("Notification cancel error:", e);
    }
};
