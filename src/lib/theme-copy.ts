import type { SupportedLocale } from "./locales";

export type ThemeChoice = "system" | "light" | "dark";

/** The theme menu's words: the extension's own setting, in each language it ships. */
export const THEME_COPY: Record<SupportedLocale, { label: string } & Record<ThemeChoice, string>> = {
  "zh-CN": { label: "主题", system: "跟随系统", light: "浅色", dark: "深色" },
  "zh-TW": { label: "主題", system: "跟隨系統", light: "淺色", dark: "深色" },
  en: { label: "Theme", system: "Follow system", light: "Light", dark: "Dark" },
  ja: { label: "テーマ", system: "システムに従う", light: "ライト", dark: "ダーク" },
  ko: { label: "테마", system: "시스템 설정 따르기", light: "라이트", dark: "다크" },
  de: { label: "Design", system: "Wie System", light: "Hell", dark: "Dunkel" },
  fr: { label: "Thème", system: "Suivre le système", light: "Clair", dark: "Sombre" },
  es: { label: "Tema", system: "Seguir el sistema", light: "Claro", dark: "Oscuro" },
  "pt-BR": { label: "Tema", system: "Seguir o sistema", light: "Claro", dark: "Escuro" },
  ru: { label: "Тема", system: "Как в системе", light: "Светлая", dark: "Темная" },
};
