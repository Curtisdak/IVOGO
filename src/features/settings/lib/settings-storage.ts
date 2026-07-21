import { defaultAppSettings } from "@/features/settings/mock-settings";
import type { AppSettings } from "@/features/settings/types";

const APP_SETTINGS_STORAGE_KEY = "ivogo.appSettings";

export function readAppSettings(): AppSettings {
  if (typeof window === "undefined") {
    return defaultAppSettings;
  }

  try {
    const rawSettings = window.localStorage.getItem(APP_SETTINGS_STORAGE_KEY);

    if (!rawSettings) {
      saveAppSettings(defaultAppSettings);
      return defaultAppSettings;
    }

    const parsedSettings = JSON.parse(rawSettings) as AppSettings;

    return {
      ...defaultAppSettings,
      ...parsedSettings,
      notifications: {
        ...defaultAppSettings.notifications,
        ...parsedSettings.notifications,
      },
      privacy: {
        ...defaultAppSettings.privacy,
        ...parsedSettings.privacy,
      },
    };
  } catch {
    return defaultAppSettings;
  }
}

export function saveAppSettings(settings: AppSettings) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(APP_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}
