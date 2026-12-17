/**
 * Русский контент сайта (основной язык).
 * Версии EN / DE / IT планируются как отдельные словари с той же структурой
 * и маршрутами с префиксом языка.
 */

export const site = {
  name: "Alina Fomina",
  nameRu: "Алина Фомина",
  tagline: "Пространства для жизни и внутреннего роста",
  description:
    "Архитектура, дизайн интерьеров, Property Potential и арт-терапевтические творческие практики.",
  url: "https://fominaalina.com",
  instagram: "https://www.instagram.com/alina_af_fomina/",
};

/** `note` — подпись под пунктом в мобильном меню. */
export type NavItem = { href: string; label: string; note?: string };

/**
 * Раздел «Журнал» временно скрыт. Чтобы вернуть: поставить true
 * и переименовать папку `src/app/_journal` в `src/app/journal`.
 */
export const showJournal: boolean = false;

export const nav: NavItem[] = [
  { href: "/", label: "Главная" },
  { href: "/about/", label: "Обо мне" },
  { href: "/architecture/", label: "Архитектура и дизайн" },
  { href: "/property-potential/", label: "Property Potential", note: "Архитектурный разбор недвижимости" },
  { href: "/art-therapy/", label: "Арт-терапия" },
  ...(showJournal ? [{ href: "/journal/", label: "Журнал" }] : []),
  { href: "/reviews/", label: "Отзывы" },
  { href: "/contact/", label: "Контакты" },
];

export const languages = [
  { code: "ru", label: "RU", href: "/", available: true },
  { code: "en", label: "EN", href: "/en/", available: false },
  { code: "de", label: "DE", href: "/de/", available: false },
  { code: "it", label: "IT", href: "/it/", available: false },
];

export const home = {
  hero: {
    eyebrow: "Архитектура · Искусство · Человек",
    title: ["Пространства", "для жизни", "и внутреннего роста."],
    lead: "Я создаю гармоничные пространства — в домах и внутри человека. Объединяю архитектуру, дизайн и арт-терапию, чтобы раскрывать потенциал мест, людей и их жизненных сценариев.",
    primary: { label: "Мои направления", href: "#directions" },
    secondary: { label: "Обо мне", href: "/about/" },
  },
  directions: [
    {
      title: "Архитектура и дизайн",
      text: "Проектирование и трансформация пространств: от частных интерьеров до инвестиционных объектов.",
      href: "/architecture/",
      tone: "interior" as const,
    },
    {
      title: "Арт-терапия",
      text: "Творческие встречи и практики, которые помогают лучше понять себя, восстановить ресурс и открыть новые возможности.",
      href: "/art-therapy/",
      tone: "art" as const,
    },
  ],
  property: {
    eyebrow: "Архитектурный разбор недвижимости",
    title: "Property Potential",
    text: "Раскрываем скрытый потенциал недвижимости, чтобы повысить её привлекательность, ценность и ликвидность.",
    cta: { label: "Узнать больше", href: "/property-potential/" },
  },
  about: {
    eyebrow: "Обо мне",
    title: "Алина Фомина",
    text: "Архитектор и арт-терапевт. Много лет я работаю с пространством, формой и смыслом — в архитектуре, интерьерах и творческих практиках. Верю, что среда, в которой мы живём, и контакт с собственным творчеством напрямую влияют на качество нашей жизни, состояние и готовность к изменениям.",
    quote: "Я верю в потенциал — пространств, людей и перемен.",
    cta: { label: "Моя история", href: "/about/" },
  },
  events: {
    eyebrow: "Ближайшие события",
    title: ["Творческие встречи", "и арт-терапия"],
    cta: { label: "Смотреть все события", href: "/art-therapy/" },
    items: [
      {
        title: "Творческая встреча для женщин",
        meta: "Мюнхен · даты уточняются",
        format: "Небольшая группа",
        tone: "art" as const,
      },
      {
        title: "Пленэр и творческая практика",
        meta: "Мюнхен · даты уточняются",
        format: "Открытый формат",
        tone: "bloom" as const,
      },
    ],
  },
  journal: {
    eyebrow: "Журнал",
    title: ["Идеи, вдохновение", "и практики"],
    cta: { label: "Перейти в журнал", href: "/journal/" },
    items: [
      { title: "Как пространство влияет на наше состояние", tone: "stone" as const },
      { title: "Второй взгляд на недвижимость: что такое Property Potential", tone: "interior" as const },
      { title: "Арт-терапия: почему творчество помогает в периоды перемен", tone: "art" as const },
    ],
  },
  cta: {
    title: ["Обсудим ваш проект", "или участие во встрече?"],
    primary: { label: "Консультация по архитектуре / Property Potential", href: "/contact/" },
    secondary: { label: "Записаться на арт-терапию", href: "/contact/" },
  },
};

/** Ссылки WhatsApp и почты с заготовленным первым сообщением и темой письма. */
const contactLinks = (message: string, subject: string) => ({
  whatsapp: `https://wa.me/79270374409?text=${encodeURIComponent(message)}`,
  email: `mailto:alina.fomina.af2@gmail.com?subject=${encodeURIComponent(subject)}`,
});

/** Плашка обращения: под портфолио и на странице «Контакты». */
export const inquiry = {
  title: ["Каждый проект", "начинается с\u00a0разговора."],
  text: "Расскажите о вашей идее или задаче.",
  whatsappLabel: "Написать в WhatsApp",
  emailLabel: "Написать на email",
  links: {
    project: contactLinks("Здравствуйте, Алина! Хочу обсудить с вами проект.", "Проект: запрос с сайта"),
    general: contactLinks("Здравствуйте, Алина! Пишу вам с сайта.", "Запрос с сайта"),
    property: contactLinks(
      "Здравствуйте, Алина! Хочу прислать план или объявление на разбор.",
      "Разбор недвижимости: запрос с сайта",
    ),
  },
};

export const notFound = {
  title: "Страница не найдена",
  eyebrow: "Страница не найдена",
  heading: ["Такой страницы", "здесь нет"],
  text: "Возможно, ссылка устарела: сайт полностью обновился, и адреса страниц изменились. Начните с главной или выберите раздел.",
  cta: "На главную",
  sectionsLabel: "Разделы сайта",
};

export type PageContent = {
  eyebrow: string;
  title: string;
  lead: string;
  blocks: string[];
};

export const pages: Record<string, PageContent> = {
  architecture: {
    eyebrow: "Архитектура и дизайн",
    title: "Пространства, в которых хочется жить",
    lead: "Проектирование частных домов и интерьеров, анализ планировок, концепции и визуализации.",
    blocks: [],
  },
  "property-potential": {
    eyebrow: "Property Potential",
    title: "Не просто объект. Его возможности.",
    lead: "Профессиональный анализ недвижимости, планировочные сценарии, визуализации и ориентировочные бюджеты преобразования. Для собственников, покупателей, инвесторов и риелторов.",
    blocks: ["Проблема клиента", "Ценность", "Процесс", "Примеры до / после", "Планировки и визуализации", "Состав результата", "Пакеты", "Вопросы и ответы", "Заявка"],
  },
  "art-therapy": {
    eyebrow: "Арт-терапия",
    title: "Время для себя. Пространство для творчества.",
    lead: "Встречи в небольшой группе, где не нужно уметь рисовать. Творчество и бережные практики, чтобы исследовать свои состояния, желания и внутренние опоры.",
    blocks: ["Подход", "Форматы встреч", "Группы", "Календарь", "Галерея", "Отзывы", "Запись"],
  },
  journal: {
    eyebrow: "Журнал",
    title: "Идеи, наблюдения, практики",
    lead: "Статьи о пространстве, недвижимости и творчестве.",
    blocks: ["Статьи"],
  },
  reviews: {
    eyebrow: "Отзывы",
    title: "Что говорят клиенты",
    lead: "Отзывы людей, для которых я проектировала дома и другие постройки.",
    blocks: [],
  },
  contact: {
    eyebrow: "Контакты",
    title: "Давайте знакомиться",
    lead: "По вопросам архитектуры, интерьеров и творческих встреч пишите мне напрямую — в WhatsApp или на почту.",
    blocks: [],
  },
  impressum: {
    eyebrow: "Правовая информация",
    title: "Impressum",
    lead: "Реквизиты будут опубликованы после проверки.",
    blocks: ["Angaben gemäß § 5 TMG"],
  },
  privacy: {
    eyebrow: "Правовая информация",
    title: "Политика конфиденциальности",
    lead: "Политика обработки данных будет опубликована после проверки.",
    blocks: ["Datenschutzerklärung"],
  },
};
