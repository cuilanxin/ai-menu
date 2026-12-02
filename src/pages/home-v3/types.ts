export type AppIconName =
  | "grid"
  | "alert"
  | "calendar"
  | "users"
  | "server"
  | "book"
  | "check"
  | "settings"
  | "chat"
  | "store"
  | "clipboard"
  | "monitor"
  | "video"
  | "mail"
  | "search"
  | "shield"
  | "workflow"
  | "tool"
  | "activity"
  | "database";

export interface AppMeta {
  name: string;
  desc: string;
  icon: AppIconName;
  isAI?: boolean;
  isCore?: boolean;
  isStore?: boolean;
  isResearch?: boolean;
  needApply?: boolean;
  defaultSize?: { w: number; h: number };
}

export interface WinState {
  app: AppMeta;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  w: number;
  h: number;
  expired: boolean;
}

export interface ThemeItem {
  key: string;
  name: string;
  color: string;
  rgb: string;
}

export interface InstalledInfo {
  expireAt?: number;
}

export interface IconPos {
  x: number;
  y: number;
}