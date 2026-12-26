
"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

type NotificationSettings = {
  sound: boolean;
  desktop: boolean;
  tabCount: boolean;
};

type NewMessage = {
  id?: string;
  name?: string;
};

const DEFAULT_SETTINGS: NotificationSettings = {
  sound: true,
  desktop: false,
  tabCount: true,
};

const SETTINGS_KEY = "admin-notification-settings";
const LAST_NOTIFIED_KEY = "admin-last-notified-message-id";

function getNotificationSettings(): NotificationSettings {
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);

    if (!stored) return DEFAULT_SETTINGS;

    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(stored),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

type NotificationManagerProps = {
  onUnreadCountChange: (count: number) => void;
};

export default function NotificationManager({
  onUnreadCountChange,
}: NotificationManagerProps) {
  useEffect(() => {
    const supabase = createClient();

    let active = true;
    let refreshing = false;

    let settings = getNotificationSettings();

    const originalTitle = document.title;

    let audioContext: AudioContext | null = null;

    // Prepare audio after a user interaction.
    const prepareAudio = async () => {
      if (!settings.sound) return;

      try {
        if (!audioContext) {
          audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
          await audioContext.resume();
        }
      } catch (error) {
        console.error("Audio initialization error:", error);
      }
    };

    // Play a short notification sound.
    const playNotificationSound = async () => {
      if (!settings.sound) return;

      try {
        if (!audioContext) {
          audioContext = new AudioContext();
        }

        if (audioContext.state === "suspended") {
          await audioContext.resume();
        }

        if (audioContext.state !== "running") return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(
          880,
          audioContext.currentTime
        );

        oscillator.frequency.setValueAtTime(
          1174,
          audioContext.currentTime + 0.12
        );

        gain.gain.setValueAtTime(
          0.0001,
          audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
          0.15,
          audioContext.currentTime + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          audioContext.currentTime + 0.4
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.4);
      } catch (error) {
        console.error("Notification sound error:", error);
      }
    };

    // Update browser tab title.
    const updateTabTitle = (count: number) => {
      if (!settings.tabCount || count <= 0) {
        document.title = originalTitle;
        return;
      }

      document.title = `(${count}) ${originalTitle}`;
    };

    // Refresh unread messages count.
    const refreshUnreadCount = async () => {
      if (!active || refreshing) return;

      refreshing = true;

      try {
        const { count, error } = await supabase
          .from("contact_messages")
          .select("*", { count: "exact", head: true })
          .eq("status", "unread");

        if (!error && active) {
          const unreadCount = count ?? 0;

          onUnreadCountChange(unreadCount);
          updateTabTitle(unreadCount);
        }

        if (error) {
          console.error(
            "Unread message count error:",
            error
          );
        }
      } catch (error) {
        console.error(
          "Notification refresh error:",
          error
        );
      } finally {
        refreshing = false;
      }
    };

    // Handle a new contact message.
   const handleNewMessage = async (message: NewMessage) => {
  if (!active) return;

  let newMessage = message;

  // If Realtime does not provide the message details,
  // fetch the latest unread message from Supabase.
  if (!newMessage.id) {
    const { data, error } = await supabase
      .from("contact_messages")
      .select("id, name")
      .eq("status", "unread")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("Failed to fetch new message:", error);
      return;
    }

    if (!data) return;

    newMessage = data;
  }

  if (!newMessage.id) return;

  // Prevent duplicate notifications.
  try {
    const lastNotifiedId =
      localStorage.getItem(LAST_NOTIFIED_KEY);

    if (lastNotifiedId === newMessage.id) return;

    localStorage.setItem(
      LAST_NOTIFIED_KEY,
      newMessage.id
    );
  } catch (error) {
    console.error("Notification deduplication error:", error);
  }

  // Sound alert.
  if (settings.sound) {
    playNotificationSound();
  }

  // Desktop notification.
  if (
    settings.desktop &&
    "Notification" in window &&
    Notification.permission === "granted"
  ) {
    try {
      const notification = new Notification(
        "New Contact Message",
        {
          body: `New message received from ${newMessage.name || "a visitor"}.`,
          icon: "/favicon.ico",
          tag: `contact-message-${newMessage.id}`,
        }
      );

      notification.onclick = () => {
        window.focus();
        window.location.href = "/admin/dashboard/messages";
        notification.close();
      };
    } catch (error) {
      console.error("Desktop notification error:", error);
    }
  }
};

    // Listen for settings changes in this tab.
    const handleSettingsChange = (event: Event) => {
      const customEvent = event as CustomEvent<NotificationSettings>;

      settings = customEvent.detail || getNotificationSettings();

      if (settings.sound) {
        prepareAudio();
      }

      if (!settings.tabCount) {
        document.title = originalTitle;
      } else {
        refreshUnreadCount();
      }
    };

    // Listen for settings changes from other tabs.
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === SETTINGS_KEY) {
        settings = getNotificationSettings();

        if (settings.tabCount) {
          refreshUnreadCount();
        } else {
          document.title = originalTitle;
        }
      }
    };

    // Realtime subscription.
    const channel = supabase
      .channel("admin-contact-messages")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "contact_messages",
        },
        (payload) => {
          refreshUnreadCount();

          console.log("Realtime event received:", payload.eventType);
console.log("New message payload:", payload.new);

if (payload.eventType === "INSERT") {
  console.log("New message detected!");
  void handleNewMessage(payload.new as NewMessage);
}
        }
      )
      .subscribe((status, err) => {
  console.log("Supabase Realtime Status:", status);

  if (status === "SUBSCRIBED") {
    console.log("Realtime connected successfully.");
    refreshUnreadCount();
  }

  if (
    status === "CHANNEL_ERROR" ||
    status === "TIMED_OUT"
  ) {
    console.error("Realtime connection error:", err);
    console.error("Realtime status:", status);
  }
});

    // Refresh when returning to the dashboard.
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refreshUnreadCount();
      }
    };

    // Refresh when internet connection returns.
    const handleOnline = () => {
      refreshUnreadCount();
    };

    window.addEventListener(
      "admin-notification-settings-change",
      handleSettingsChange
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener("online", handleOnline);

    return () => {
      active = false;

      document.title = originalTitle;

      window.removeEventListener(
        "admin-notification-settings-change",
        handleSettingsChange
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener(
        "online",
        handleOnline
      );

      supabase.removeChannel(channel);

      if (audioContext) {
        audioContext.close();
      }
    };
  }, [onUnreadCountChange]);

  return null;
}
