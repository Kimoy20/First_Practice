"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Database,
  Eye,
  EyeOff,
  Globe,
  Moon,
  Save,
  Settings,
  Shield,
  Sun,
} from "lucide-react";

type ThemeMode = "light" | "dark" | "auto";

type SettingsTab =
  | "general"
  | "notifications"
  | "privacy"
  | "security"
  | "appearance";

interface SystemSettings {
  practiceName: string;
  email: string;
  phone: string;
  address: string;
  timezone: string;
  language: string;
  notifications: {
    email: boolean;
    sms: boolean;
    appointments: boolean;
    labResults: boolean;
    emergency: boolean;
  };
  privacy: {
    shareData: boolean;
    analytics: boolean;
    marketing: boolean;
  };
  security: {
    twoFactor: boolean;
    sessionTimeout: number;
    ipWhitelist: boolean;
  };
  appearance: {
    theme: ThemeMode;
    compactMode: boolean;
  };
}

const SETTINGS_STORAGE_KEY = "mpm_settings_v1";

const defaultSettings: SystemSettings = {
  practiceName: "MediCare Practice",
  email: "contact@medicare.com",
  phone: "+1 (555) 123-4567",
  address: "123 Medical Center Dr, Suite 100, Healthcare City, HC 12345",
  timezone: "America/New_York",
  language: "en",
  notifications: {
    email: true,
    sms: true,
    appointments: true,
    labResults: true,
    emergency: false,
  },
  privacy: {
    shareData: false,
    analytics: true,
    marketing: false,
  },
  security: {
    twoFactor: false,
    sessionTimeout: 30,
    ipWhitelist: false,
  },
  appearance: {
    theme: "light",
    compactMode: false,
  },
};

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;
}

function applyTheme(theme: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;

  const resolved =
    theme === "auto" ? (getSystemPrefersDark() ? "dark" : "light") : theme;

  if (resolved === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
}

function applyCompactMode(enabled: boolean) {
  if (typeof document === "undefined") return;
  if (enabled) document.body.classList.add("compact-mode");
  else document.body.classList.remove("compact-mode");
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [showApiKeys, setShowApiKeys] = useState(false);
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SystemSettings>;
        setSettings((prev) => ({
          ...prev,
          ...parsed,
          notifications: {
            ...prev.notifications,
            ...(parsed.notifications ?? {}),
          },
          privacy: { ...prev.privacy, ...(parsed.privacy ?? {}) },
          security: { ...prev.security, ...(parsed.security ?? {}) },
          appearance: { ...prev.appearance, ...(parsed.appearance ?? {}) },
        }));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    applyTheme(settings.appearance.theme);
    applyCompactMode(settings.appearance.compactMode);

    if (settings.appearance.theme === "auto") {
      const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
      const handler = () => applyTheme("auto");
      mql?.addEventListener?.("change", handler);
      return () => mql?.removeEventListener?.("change", handler);
    }
  }, [settings.appearance.theme, settings.appearance.compactMode]);

  const tabs = useMemo(
    () => [
      { id: "general" as const, label: "General", icon: Settings },
      { id: "notifications" as const, label: "Notifications", icon: Bell },
      { id: "privacy" as const, label: "Privacy", icon: Shield },
      { id: "security" as const, label: "Security", icon: Shield },
      { id: "appearance" as const, label: "Appearance", icon: Globe },
    ],
    [],
  );

  const saveSettings = () => {
    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(settings),
      );
    } catch {
      // ignore
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2 text-lg">
          Manage your practice preferences and system configuration
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/60 card-shadow overflow-hidden">
        <div className="border-b border-gray-200/60">
          <nav
            className="flex flex-wrap gap-x-8 px-6"
            aria-label="Settings navigation"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "general" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">General</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Practice Name
                    </label>
                    <input
                      type="text"
                      value={settings.practiceName}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          practiceName: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={settings.phone}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    <textarea
                      value={settings.address}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Timezone
                    </label>
                    <select
                      value={settings.timezone}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          timezone: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    >
                      <option value="America/New_York">
                        Eastern Time (ET)
                      </option>
                      <option value="America/Chicago">Central Time (CT)</option>
                      <option value="America/Denver">Mountain Time (MT)</option>
                      <option value="America/Los_Angeles">
                        Pacific Time (PT)
                      </option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Asia/Manila">Manila (PHT)</option>
                      <option value="Asia/Singapore">Singapore (SGT)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Language
                    </label>
                    <select
                      value={settings.language}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          language: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="zh">Chinese</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Appearance
              </h2>

              <div className="space-y-4">
                <div className="py-3 px-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Theme</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Applies immediately and is saved on this device
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-3">
                    {(["light", "dark", "auto"] as const).map((theme) => (
                      <button
                        key={theme}
                        onClick={() =>
                          setSettings((prev) => ({
                            ...prev,
                            appearance: { ...prev.appearance, theme },
                          }))
                        }
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-all ${
                          settings.appearance.theme === theme
                            ? "border-blue-500 bg-blue-50 text-blue-600"
                            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {theme === "light" && <Sun className="w-4 h-4" />}
                        {theme === "dark" && <Moon className="w-4 h-4" />}
                        {theme === "auto" && <Globe className="w-4 h-4" />}
                        <span className="text-sm font-medium capitalize">
                          {theme}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Compact Mode
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Reduces padding and spacing
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        appearance: {
                          ...prev.appearance,
                          compactMode: !prev.appearance.compactMode,
                        },
                      }))
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.appearance.compactMode
                        ? "bg-blue-600"
                        : "bg-gray-200"
                    }`}
                    type="button"
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                        settings.appearance.compactMode
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "general" && activeTab !== "appearance" && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {tabs.find((t) => t.id === activeTab)?.label}
              </h2>

              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Database className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-700">
                      Manage API Keys
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowApiKeys((v) => !v)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {showApiKeys ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {showApiKeys && (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <span className="text-sm text-gray-600">
                        Production Key
                      </span>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        prod_1234567890abcdef
                      </code>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white rounded">
                      <span className="text-sm text-gray-600">
                        Development Key
                      </span>
                      <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                        dev_0987654321fedcba
                      </code>
                    </div>
                  </div>
                )}
              </div>

              <div className="text-sm text-gray-500">
                This section is currently UI-only in the mock app.
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200/60">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                saveSettings();
                applyTheme(settings.appearance.theme);
                applyCompactMode(settings.appearance.compactMode);
              }}
              className="gradient-bg text-white px-6 py-3 rounded-2xl font-semibold hover-scale card-shadow flex items-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>Save Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
