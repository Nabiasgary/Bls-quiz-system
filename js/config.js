/**
 * BLS Quiz System - Configuration
 * تنظیمات آزمون‌ها، سهمیه‌های دسته‌بندی، و حدود نصاب
 */

// ۱) تنظیمات هر آزمون/مرحله
const EXAM_CONFIG = {
  "educare-public": {
    audience: "public",
    mode: "educare",
    stage: null,
    questionCount: 30,
    passScore: null,
    timeLimitSec: null,
    label: {
      fa: "آموزشی - عمومی",
      en: "Educare - Public",
      ar: "تعليمي - عام",
      zh: "教育 - 公众",
      ru: "Обучение - Публичное",
      es: "Educativo - Público",
      de: "Lehrreich - Öffentlich",
      fr: "Éducatif - Public",
      tr: "Eğitim - Halka Açık"
    }
  },
  "educare-med": {
    audience: "med",
    mode: "educare",
    stage: null,
    questionCount: 30,
    passScore: null,
    timeLimitSec: null,
    label: {
      fa: "آموزشی - پزشکی",
      en: "Educare - Medical",
      ar: "تعليمي - طبي",
      zh: "教育 - 医学",
      ru: "Обучение - Медицина",
      es: "Educativo - Médico",
      de: "Lehrreich - Medizinisch",
      fr: "Éducatif - Médical",
      tr: "Eğitim - Tıbbi"
    }
  },
  "public-multi-step1": {
    audience: "public",
    mode: "multi",
    stage: 1,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۱ - عمومی",
      en: "Step 1 - Public",
      ar: "المرحلة ۱ - عام",
      zh: "第1阶段 - 公众",
      ru: "Этап 1 - Публичное",
      es: "Etapa 1 - Público",
      de: "Stufe 1 - Öffentlich",
      fr: "Étape 1 - Public",
      tr: "Aşama 1 - Halka Açık"
    }
  },
  "public-multi-step2": {
    audience: "public",
    mode: "multi",
    stage: 2,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۲ - عمومی",
      en: "Step 2 - Public",
      ar: "المرحلة ۲ - عام",
      zh: "第2阶段 - 公众",
      ru: "Этап 2 - Публичное",
      es: "Etapa 2 - Público",
      de: "Stufe 2 - Öffentlich",
      fr: "Étape 2 - Public",
      tr: "Aşama 2 - Halka Açık"
    }
  },
  "public-multi-step3": {
    audience: "public",
    mode: "multi",
    stage: 3,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۳ - عمومی",
      en: "Step 3 - Public",
      ar: "المرحلة ۳ - عام",
      zh: "第3阶段 - 公众",
      ru: "Этап 3 - Публичное",
      es: "Etapa 3 - Público",
      de: "Stufe 3 - Öffentlich",
      fr: "Étape 3 - Public",
      tr: "Aşama 3 - Halka Açık"
    }
  },
  "med-multi-step1": {
    audience: "med",
    mode: "multi",
    stage: 1,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۱ - پزشکی",
      en: "Step 1 - Medical",
      ar: "المرحلة ۱ - طبي",
      zh: "第1阶段 - 医学",
      ru: "Этап 1 - Медицина",
      es: "Etapa 1 - Médico",
      de: "Stufe 1 - Medizinisch",
      fr: "Étape 1 - Médical",
      tr: "Aşama 1 - Tıbbi"
    }
  },
  "med-multi-step2": {
    audience: "med",
    mode: "multi",
    stage: 2,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۲ - پزشکی",
      en: "Step 2 - Medical",
      ar: "المرحلة ۲ - طبي",
      zh: "第2阶段 - 医学",
      ru: "Этап 2 - Медицина",
      es: "Etapa 2 - Médico",
      de: "Stufe 2 - Medizinisch",
      fr: "Étape 2 - Médical",
      tr: "Aşama 2 - Tıbbi"
    }
  },
  "med-multi-step3": {
    audience: "med",
    mode: "multi",
    stage: 3,
    questionCount: 30,
    passScore: 70,
    timeLimitSec: null,
    label: {
      fa: "مرحله ۳ - پزشکی",
      en: "Step 3 - Medical",
      ar: "المرحلة ۳ - طبي",
      zh: "第3阶段 - 医学",
      ru: "Этап 3 - Медицина",
      es: "Etapa 3 - Médico",
      de: "Stufe 3 - Medizinisch",
      fr: "Étape 3 - Médical",
      tr: "Aşama 3 - Tıbbi"
    }
  }
};

// ۲) سهمیه‌های دسته‌بندی برای هر آزمون
const CATEGORY_QUOTAS = {
  // آموزشی - عمومی
  "educare-public": {
    scene_safety: 4,
    aed: 6,
    cpr: 10,
    airway: 5,
    choking: 3,
    bleeding: 2
  },
  // آموزشی - پزشکی
  "educare-med": {
    scene_safety: 3,
    aed: 7,
    cpr: 12,
    airway: 4,
    choking: 2,
    bleeding: 2
  },
  // مرحله ۱ - عمومی
  "public-multi-step1": {
    scene_safety: 5,
    aed: 7,
    cpr: 10,
    airway: 4,
    choking: 2,
    bleeding: 2
  },
  // مرحله ۲ - عمومی
  "public-multi-step2": {
    scene_safety: 4,
    aed: 6,
    cpr: 12,
    airway: 5,
    choking: 2,
    bleeding: 1
  },
  // مرحله ۳ - عمومی
  "public-multi-step3": {
    scene_safety: 3,
    aed: 5,
    cpr: 14,
    airway: 5,
    choking: 2,
    bleeding: 1
  },
  // مرحله ۱ - پزشکی
  "med-multi-step1": {
    scene_safety: 3,
    aed: 8,
    cpr: 12,
    airway: 4,
    choking: 2,
    bleeding: 1
  },
  // مرحله ۲ - پزشکی
  "med-multi-step2": {
    scene_safety: 2,
    aed: 7,
    cpr: 14,
    airway: 5,
    choking: 1,
    bleeding: 1
  },
  // مرحله ۳ - پزشکی
  "med-multi-step3": {
    scene_safety: 2,
    aed: 6,
    cpr: 16,
    airway: 4,
    choking: 1,
    bleeding: 1
  }
};

// ۳) دسته‌بندی‌های معتبر
const VALID_CATEGORIES = [
  "scene_safety",
  "aed",
  "cpr",
  "airway",
  "choking",
  "bleeding"
];

// ۴) زبان‌های پشتیبانی‌شده
const SUPPORTED_LANGUAGES = [
  { code: "fa", name: "فارسی", dir: "rtl" },
  { code: "en", name: "English", dir: "ltr" },
  { code: "ar", name: "العربية", dir: "rtl" },
  { code: "zh", name: "中文", dir: "ltr" },
  { code: "ru", name: "Русский", dir: "ltr" },
  { code: "es", name: "Español", dir: "ltr" },
  { code: "de", name: "Deutsch", dir: "ltr" },
  { code: "fr", name: "Français", dir: "ltr" },
  { code: "tr", name: "Türkçe", dir: "ltr" }
];

// ۵) زبان پیش‌فرض
const DEFAULT_LANGUAGE = "fa";

// ۶) حد نصاب قفل مرحله (% صحیح)
const PASS_THRESHOLD = 70;

// ۷) تنظیمات localStorage
const STORAGE_KEYS = {
  examState: "bls.examState.v1",
  currentLanguage: "bls.lang.v1",
  recentAttempts: "bls.recentAttempts.v1"
};
