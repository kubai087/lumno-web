import type { SupportedLocale } from "../../../lib/locales";

/** The appearance panel's own words, from lumno-extension/_locales. */
export const PANEL_COPY: Record<SupportedLocale, { title: string; more: string; sources: string[] }> = {
  "zh-CN": { title: "外观设置", more: "更多设置", sources: ["内置", "动态", "本地", "Bing", "精选"] },
  "zh-TW": { title: "外觀設定", more: "更多設定", sources: ["內建", "動態", "本機", "Bing", "精選"] },
  en: { title: "Appearance settings", more: "More settings", sources: ["Built-in", "Dynamic", "Local", "Bing", "Curated"] },
  ja: { title: "外観設定", more: "その他の設定", sources: ["内蔵", "動的", "この端末", "Bing", "厳選"] },
  ko: { title: "모양 설정", more: "설정 더보기", sources: ["기본 제공", "동적", "로컬", "Bing", "추천"] },
  de: { title: "Darstellung", more: "Weitere Einstellungen", sources: ["Integriert", "Dynamisch", "Lokal", "Bing", "Ausgewählt"] },
  fr: { title: "Paramètres d’apparence", more: "Plus de paramètres", sources: ["Intégrés", "Dynamiques", "Locaux", "Bing", "Sélection"] },
  es: { title: "Configuración de apariencia", more: "Más ajustes", sources: ["Integrados", "Dinámicos", "Locales", "Bing", "Seleccionados"] },
  "pt-BR": { title: "Configurações de aparência", more: "Mais configurações", sources: ["Integrados", "Dinâmicos", "Local", "Bing", "Selecionados"] },
  ru: { title: "Настройки внешнего вида", more: "Другие настройки", sources: ["Встроенные", "Динамические", "Локальные", "Bing", "Подборка"] },
};
