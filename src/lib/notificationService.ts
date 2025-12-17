import { supabase, type Notification } from "./supabase";

export const notificationService = {
  // Create a new notification
  createNotification: async (
    customerId: string,
    title: string,
    message: string,
    type: Notification['type']
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("notifications")
        .insert([
          {
            customer_id: customerId,
            title,
            message,
            type,
            is_read: false,
          },
        ]);

      if (error) {
        console.error("createNotification error:", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("createNotification exception:", err);
      return false;
    }
  },

  // Get notifications for a specific customer
  getCustomerNotifications: async (customerId: string): Promise<Notification[]> => {
    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("customer_id", customerId)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("getCustomerNotifications error:", error);
        return [];
      }

      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error("getCustomerNotifications exception:", err);
      return [];
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId);

      if (error) {
        console.error("markAsRead error:", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("markAsRead exception:", err);
      return false;
    }
  },

  // Mark all notifications as read for a customer
  markAllAsRead: async (customerId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("customer_id", customerId)
        .eq("is_read", false);

      if (error) {
        console.error("markAllAsRead error:", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("markAllAsRead exception:", err);
      return false;
    }
  },

  // Get unread notification count for a customer
  getUnreadCount: async (customerId: string): Promise<number> => {
    try {
      const { count, error } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("customer_id", customerId)
        .eq("is_read", false);

      if (error) {
        console.error("getUnreadCount error:", error);
        return 0;
      }

      return count || 0;
    } catch (err) {
      console.error("getUnreadCount exception:", err);
      return 0;
    }
  },

  // Delete notification
  deleteNotification: async (notificationId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("id", notificationId);

      if (error) {
        console.error("deleteNotification error:", error);
        return false;
      }

      return true;
    } catch (err) {
      console.error("deleteNotification exception:", err);
      return false;
    }
  },

  // Get latest notification for a customer (for dashboard display)
  getLatestNotification: async (customerId: string): Promise<Notification | null> => {
    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("customer_id", customerId)
        .eq("is_read", false)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error("getLatestNotification error:", error);
        return null;
      }

      return data || null;
    } catch (err) {
      console.error("getLatestNotification exception:", err);
      return null;
    }
  }
};
