
"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Bell,
  Volume2,
  Monitor,
  AppWindow,
  CheckCircle2,
  AlertCircle,
  UserRound,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

type NotificationSettings = {
  sound: boolean;
  desktop: boolean;
  tabCount: boolean;
};

const DEFAULT_SETTINGS: NotificationSettings = {
  sound: true,
  desktop: false,
  tabCount: true,
};

export default function SettingsPage() {
  const [settings, setSettings] =
    useState<NotificationSettings>(DEFAULT_SETTINGS);

  const [permission, setPermission] = useState<
    NotificationPermission | "unsupported"
  >("unsupported");

  const [saved, setSaved] = useState(false);
  const [testMessage, setTestMessage] = useState("");

  const [notificationsExpanded, setNotificationsExpanded] =
    useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("admin-notification-settings");

    if (stored) {
      try {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(stored),
        });
      } catch {
        localStorage.removeItem("admin-notification-settings");
      }
    }

    if ("Notification" in window) {
      setPermission(Notification.permission);
    } else {
      setPermission("unsupported");
    }
  }, []);

  const updateSetting = (
  key: keyof NotificationSettings,
  value: boolean
) => {
  setSettings((current) => {
    const updated = { ...current, [key]: value };

    localStorage.setItem(
      "admin-notification-settings",
      JSON.stringify(updated)
    );

    window.dispatchEvent(
      new CustomEvent("admin-notification-settings-change", {
        detail: updated,
      })
    );

    return updated;
  });

  setSaved(true);
  setTimeout(() => setSaved(false), 2000);
};

  const enableDesktopNotifications = async () => {
    if (!("Notification" in window)) {
      setTestMessage(
        "This browser does not support desktop notifications."
      );
      return;
    }

    const result = await Notification.requestPermission();

    setPermission(result);

    if (result === "granted") {
      updateSetting("desktop", true);
      setTestMessage(
        "Desktop notifications enabled successfully."
      );
    } else {
      updateSetting("desktop", false);
      setTestMessage(
        "Notification permission was not granted."
      );
    }
  };

  const sendTestNotification = () => {
    if (!settings.desktop) {
      setTestMessage(
        "Enable desktop notifications first."
      );
      return;
    }

    if (permission !== "granted") {
      setTestMessage(
        "Please grant browser notification permission first."
      );
      return;
    }

    new Notification("Kaushalya Admin Dashboard", {
      body: "Your desktop notification system is working.",
      icon: "/favicon.ico",
    });

    setTestMessage(
      "Test notification sent successfully."
    );
  };

  const settingItems = [
    {
      key: "sound" as const,
      title: "Sound Alerts",
      description:
        "Play a sound when a new contact message arrives.",
      icon: Volume2,
    },
    {
      key: "desktop" as const,
      title: "Desktop Notifications",
      description:
        "Show Windows desktop notifications for new messages.",
      icon: Monitor,
    },
    {
      key: "tabCount" as const,
      title: "Browser Tab Count",
      description:
        "Display unread message count in the browser tab title.",
      icon: AppWindow,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">

      {/* Page heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 text-purple-400">
          <Settings size={17} />

          <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
            System Configuration
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Settings
        </h1>

        <p className="mt-2 text-sm text-white/40">
          Manage your administrator account and dashboard preferences.
        </p>
      </div>

      {/* General Settings */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#111315] to-[#08090b]">

        <div className="flex items-center gap-3 border-b border-white/[0.08] px-6 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
            <UserRound size={18} className="text-white/70" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">
              General Settings
            </h2>

            <p className="mt-1 text-xs text-white/40">
              Administrator account information.
            </p>
          </div>
        </div>

        <div className="space-y-4 p-6">

          <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <div>
              <p className="text-xs text-white/40">
                Account Type
              </p>

              <p className="mt-2 text-sm font-medium text-white">
                System Administrator
              </p>
            </div>

            <ShieldCheck
              size={20}
              className="text-purple-400"
            />
          </div>

          <p className="text-xs text-white/35">
            Account email and authentication are managed through
            your secure administrator profile.
          </p>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-[#111315] to-[#08090b]">

        {/* Collapsible Header */}
        <button
          type="button"
          onClick={() =>
            setNotificationsExpanded((current) => !current)
          }
          aria-expanded={notificationsExpanded}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-white/[0.025]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/[0.10]">
              <Bell
                size={18}
                className="text-purple-400"
              />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Notifications
              </h2>

              <p className="mt-1 text-xs text-white/40">
                Customize how you receive new contact message alerts.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-[10px] uppercase tracking-wider text-white/35 sm:block">
              {notificationsExpanded ? "Collapse" : "Expand"}
            </span>

            <ChevronDown
              size={19}
              className={`text-white/50 transition-transform duration-300 ${
                notificationsExpanded ? "rotate-180" : "rotate-0"
              }`}
            />
          </div>
        </button>

        {/* Expandable Content */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            notificationsExpanded
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">

            <div className="border-t border-white/[0.08]">

              {/* Notification Options */}
              <div className="divide-y divide-white/[0.06] px-6">

                {settingItems.map((item) => {
                  const Icon = item.icon;
                  const enabled = settings[item.key];

                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-5 py-5"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
                          <Icon
                            size={17}
                            className="text-white/60"
                          />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-white/40">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={item.title}
                        onClick={() => {
                          if (
                            item.key === "desktop" &&
                            !enabled
                          ) {
                            enableDesktopNotifications();
                          } else {
                            updateSetting(
                              item.key,
                              !enabled
                            );
                          }
                        }}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                          enabled
                            ? "bg-purple-500"
                            : "bg-white/15"
                        }`}
                      >
                        <span
                          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                            enabled ? "left-6" : "left-1"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Browser Permission */}
              <div className="mx-6 mb-5 mt-2 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                <div className="flex items-center gap-3">

                  {permission === "granted" ? (
                    <CheckCircle2
                      size={17}
                      className="text-green-400"
                    />
                  ) : (
                    <AlertCircle
                      size={17}
                      className="text-yellow-400"
                    />
                  )}

                  <div>
                    <p className="text-xs font-medium text-white">
                      Browser Permission
                    </p>

                    <p className="mt-1 text-[11px] text-white/40">
                      {permission === "granted"
                        ? "Notifications permission granted."
                        : permission === "denied"
                          ? "Permission blocked. Change it in browser site settings."
                          : permission === "unsupported"
                            ? "Browser notifications are unsupported."
                            : "Permission has not been granted yet."}
                    </p>
                  </div>
                </div>

                {permission === "default" && (
                  <button
                    type="button"
                    onClick={enableDesktopNotifications}
                    className="rounded-lg border border-white/10 px-3 py-2 text-[10px] font-medium text-white/70 transition hover:bg-white/[0.07]"
                  >
                    Enable
                  </button>
                )}
              </div>

              {/* Test Notification */}
              <div className="flex flex-col gap-4 border-t border-white/[0.08] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-xs font-medium text-white">
                    Test Desktop Notification
                  </p>

                  <p className="mt-1 text-[11px] text-white/40">
                    Send a sample notification to check your browser configuration.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={sendTestNotification}
                  className="rounded-xl border border-purple-400/30 bg-purple-500/[0.12] px-4 py-2.5 text-xs font-medium text-purple-300 transition hover:bg-purple-500/[0.20]"
                >
                  Send Test
                </button>
              </div>

              {/* Messages */}
              {testMessage && (
                <div className="border-t border-white/[0.07] px-6 py-4">
                  <p className="text-xs text-white/65">
                    {testMessage}
                  </p>
                </div>
              )}

              {saved && (
                <div className="border-t border-white/[0.07] px-6 py-3">
                  <p className="text-xs text-green-400">
                    Settings saved successfully.
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
