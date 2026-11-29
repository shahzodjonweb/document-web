// Public marketing site copy (docs/site/pages.json). Tuples are [en, uz, ru], as in catalog.ts.
// {brand} and {formerBrand} are filled by the site; {{…}} tokens are owner placeholders listed in
// docs/site/copy/facts-checklist.md. Numbers come from origin/main of document-platform or owner decisions.
export const site = {
  // ── Header and navigation (spec §9) ──
  siteNavLabel: ['Main navigation', 'Asosiy menyu', 'Основное меню'],
  siteNavSkip: ['Skip to content', 'Asosiy qismga o‘tish', 'Перейти к содержанию'],
  siteNavHome: ['{brand} home page', '{brand} bosh sahifasi', 'Главная страница {brand}'],
  siteNavTools: ['Tools', 'Vositalar', 'Инструменты'],
  siteNavEditor: ['PDF editor', 'PDF muharriri', 'Редактор PDF'],
  siteNavAi: ['AI', 'Sunʼiy intellekt', 'ИИ'],
  siteNavPricing: ['Pricing', 'Tariflar', 'Тарифы'],
  siteNavTelegram: ['Telegram bot', 'Telegram bot', 'Telegram-бот'],
  siteNavSignIn: ['Sign in', 'Kirish', 'Войти'],
  siteNavStart: ['Get started', 'Boshlash', 'Начать работу'],
  siteNavStartShort: ['Start', 'Boshlash', 'Начать'],
  siteNavOpenWorkspace: ['Open workspace', 'Kabinetga kirish', 'Открыть кабинет'],
  siteNavMenuOpen: ['Open menu', 'Menyuni ochish', 'Открыть меню'],
  siteNavMenuClose: ['Close menu', 'Menyuni yopish', 'Закрыть меню'],
  siteNavAllTools: ['All tools', 'Barcha vositalar', 'Все инструменты'],
  siteNavThemeToggle: ['Switch light or dark theme', 'Yorug‘ yoki qorong‘i rejim', 'Светлая или тёмная тема'],

  // Tools mega menu: four columns and a limits row.
  siteMegaOrganize: ['Organize pages', 'Sahifalarni tartiblash', 'Работа со страницами'],
  siteMegaConvert: ['Convert and compress', 'Aylantirish va siqish', 'Конвертация и сжатие'],
  siteMegaSecure: ['Text, passwords and signing', 'Matn, parol va imzo', 'Текст, пароли и подпись'],
  siteMegaEdit: ['Edit', 'Tahrirlash', 'Редактирование'],
  siteMegaLimits: [
    'Website: up to 200 MB per file and 1,000 pages per task. Telegram bot: up to 20 MB per file.',
    'Saytda: har bir fayl 200 MBgacha, bitta amalda 1 000 sahifagacha. Telegram botda: har bir fayl 20 MBgacha.',
    'Сайт: до 200 МБ на файл и до 1000 страниц за задачу. Telegram-бот: до 20 МБ на файл.',
  ],

  // AI dropdown: name + one line each.
  siteMenuAiDocuments: ['AI documents', 'AI hujjatlar', 'Документы с ИИ'],
  siteMenuAiDocumentsLine: [
    'A PDF on any topic, up to 35 pages',
    'Istalgan mavzuda 35 sahifagacha PDF',
    'PDF на любую тему, до 35 страниц',
  ],
  siteMenuAiReferat: ['Referat', 'Referat va mustaqil ish', 'Реферат'],
  siteMenuAiReferatLine: [
    'A draft report with a plan to build on',
    'Reja, kirish va xulosali qoralama',
    'Черновик с планом, введением и выводами',
  ],
  siteMenuAiSlides: ['AI presentations', 'AI taqdimotlar', 'Презентации с ИИ'],
  siteMenuAiSlidesLine: [
    'Editable PowerPoint, up to 60 slides',
    'Tahrirlanadigan PowerPoint, 60 slaydgacha',
    'Редактируемый PowerPoint, до 60 слайдов',
  ],
  siteMenuAiCv: ['AI CV', 'AI rezyume', 'Резюме с ИИ'],
  siteMenuAiCvLine: [
    '50 templates, one or two pages',
    '50 ta shablon, 1–2 sahifa',
    '50 шаблонов, 1–2 страницы',
  ],
  siteMenuGuide: ['Prompt guide', 'So‘rov yozish qo‘llanmasi', 'Как писать запросы'],
  siteMenuGuideLine: [
    'How to ask for a better result',
    'Yaxshiroq natija uchun qanday yozish kerak',
    'Как точнее описать, что нужно',
  ],

  // ── Language switch ──
  siteLangLabel: ['Language', 'Til', 'Язык'],
  siteLangChoose: ['Choose language', 'Tilni tanlang', 'Выберите язык'],
  siteLangEn: ['English', 'English', 'English'],
  siteLangUz: ['O‘zbekcha', 'O‘zbekcha', 'O‘zbekcha'],
  siteLangRu: ['Русский', 'Русский', 'Русский'],
  siteLangCurrent: ['Current language: {language}', 'Hozirgi til: {language}', 'Текущий язык: {language}'],

  // ── Breadcrumbs (internal-linking.md §5) ──
  siteCrumbLabel: ['Breadcrumb', 'Sahifa yo‘li', 'Навигационная цепочка'],
  siteCrumbHome: ['Home', 'Bosh sahifa', 'Главная'],
  siteCrumbTools: ['PDF tools', 'PDF vositalari', 'Инструменты PDF'],
  siteCrumbEditor: ['PDF editor', 'PDF muharriri', 'Редактор PDF'],
  siteCrumbAi: ['AI', 'Sunʼiy intellekt', 'ИИ'],
  siteCrumbGuide: ['Prompt guide', 'So‘rov yozish qo‘llanmasi', 'Как писать запросы'],
  siteCrumbPricing: ['Pricing', 'Tariflar', 'Тарифы'],
  siteCrumbTelegram: ['Telegram bot', 'Telegram bot', 'Telegram-бот'],
  siteCrumbInvite: ['Invite friends', 'Do‘stlarni taklif qilish', 'Пригласить друзей'],
  siteCrumbHelp: ['Help', 'Yordam', 'Помощь'],
  siteCrumbAbout: ['Company and contacts', 'Kompaniya va aloqa', 'Компания и контакты'],
  siteCrumbLegal: ['Legal', 'Huquqiy hujjatlar', 'Правовые документы'],
  siteCrumbReferat: ['Reports (referat)', 'Referat', 'Реферат'],

  // ── Footer (spec §10) ──
  siteFooterBlurb: [
    '{brand} (formerly {formerBrand}): PDF tools, a PDF editor and AI documents, presentations and CVs. On the web and in Telegram.',
    '{brand} (avvalgi nomi {formerBrand}) — PDF vositalari, PDF muharriri, AI yordamida hujjat, taqdimot va rezyume. Saytda va Telegramda.',
    '{brand} (раньше {formerBrand}): инструменты и редактор PDF, документы, презентации и резюме с ИИ. На сайте и в Telegram.',
  ],
  siteFooterBot: ['Open the bot', 'Botni ochish', 'Открыть бота'],
  siteFooterChannel: ['Our Telegram channel', 'Telegram kanalimiz', 'Наш Telegram-канал'],
  siteFooterPopular: ['Popular tools', 'Ommabop vositalar', 'Популярные инструменты'],
  siteFooterProduct: ['Product', 'Xizmatlar', 'Сервис'],
  siteFooterHelp: ['Help', 'Yordam', 'Помощь'],
  siteFooterLegal: ['Legal', 'Huquqiy hujjatlar', 'Документы'],
  siteFooterHelpCentre: ['Help centre', 'Yordam markazi', 'Справочный центр'],
  siteFooterAbout: ['Company and contacts', 'Kompaniya va aloqa', 'Компания и контакты'],
  siteFooterInvite: ['Invite friends', 'Do‘stlarni taklif qilish', 'Пригласить друзей'],
  siteFooterRequisites: ['Seller details', 'Sotuvchi rekvizitlari', 'Реквизиты продавца'],
  siteFooterSeller: ['Seller', 'Sotuvchi', 'Продавец'],
  siteFooterStir: ['TIN (STIR)', 'STIR', 'ИНН (STIR)'],
  siteFooterAddress: ['Legal address', 'Yuridik manzil', 'Юридический адрес'],
  siteFooterPhone: ['Phone', 'Telefon', 'Телефон'],
  siteFooterEmail: ['Email', 'Elektron pochta', 'Эл. почта'],
  siteFooterSupport: ['Support', 'Yordam xizmati', 'Поддержка'],
  siteFooterCards: ['We accept cards', 'Qabul qilinadigan kartalar', 'Принимаем карты'],
  siteFooterCopyright: [
    '© {year} {company}. All rights reserved.',
    '© {year} {company}. Barcha huquqlar himoyalangan.',
    '© {year} {company}. Все права защищены.',
  ],
  siteValueMissing: ['To be added', 'Tez orada qo‘shiladi', 'Скоро добавим'],

  // Company, as the law asks for it on every page (sitemap §5.2).
  siteCompanyName: [
    'ARCANIUM TECHNOLOGIES LLC',
    '«ARCANIUM TECHNOLOGIES» MCHJ',
    'ООО «ARCANIUM TECHNOLOGIES»',
  ],
  siteCompanyAddress: [
    '25 Markaz-4, Qashqar mahalla, Yunusobod district, Tashkent, Uzbekistan',
    'Toshkent shahri, Yunusobod tumani, Qashqar MFY, Markaz 4 mavzesi, 25-uy',
    'г. Ташкент, Юнусабадский район, МФЙ Кашкар, массив Марказ-4, дом 25',
  ],

  // Shared link labels.
  siteLinkOffer: ['Public offer', 'Ommaviy oferta', 'Публичная оферта'],
  siteLinkPrivacy: ['Privacy policy', 'Maxfiylik siyosati', 'Политика конфиденциальности'],
  siteLinkRefunds: ['Refund policy', 'To‘lovni qaytarish', 'Возврат средств'],
  siteLinkCookies: ['Cookies and storage', 'Cookie va xotira', 'Cookie и хранилище'],
  siteLinkLearnMore: ['Learn more', 'Batafsil', 'Подробнее'],
  siteLinkOpenInTelegram: ['Open in Telegram', 'Telegramda ochish', 'Открыть в Telegram'],
  siteLinkInTelegram: ['In Telegram', 'Telegramda', 'В Telegram'],
  siteLinkComparePlans: ['Compare plans', 'Tariflarni solishtirish', 'Сравнить тарифы'],
  siteSectionFaqTitle: ['Questions and answers', 'Savol va javoblar', 'Вопросы и ответы'],
  siteRelatedTitle: ['Related tools', 'O‘xshash vositalar', 'Похожие инструменты'],
  siteRelatedTitleAi: ['Also useful', 'Bular ham foydali', 'Пригодится также'],

  // ── Shared blocks of the tool template (design/pages/tool.md) ──
  siteToolChipBot: ['Also in the Telegram bot', 'Telegram botda ham bor', 'Есть и в Telegram-боте'],
  siteToolChipWebOnly: ['On the website', 'Faqat saytda', 'Только на сайте'],
  siteToolDropOr: ['or drag files here', 'yoki fayllarni shu yerga torting', 'или перетащите файлы сюда'],
  siteToolLimitsTitle: ['Limits', 'Limitlar', 'Ограничения'],
  siteToolLimitsWebLabel: ['On the website', 'Saytda', 'На сайте'],
  siteToolLimitsWebValue: ['200 MB · 1,000 pages', '200 MB · 1 000 sahifa', '200 МБ · 1000 страниц'],
  siteToolLimitsWebNote: [
    'Up to 200 MB per file and 1,000 pages per task, on every plan.',
    'Barcha tariflarda: har bir fayl 200 MBgacha, bitta amalda 1 000 sahifagacha.',
    'До 200 МБ на файл и до 1000 страниц за задачу — на любом тарифе.',
  ],
  siteToolLimitsBotLabel: ['In Telegram', 'Telegramda', 'В Telegram'],
  siteToolLimitsBotValue: ['20 MB per file', 'Har bir fayl 20 MBgacha', 'До 20 МБ на файл'],
  siteToolLimitsBotNote: [
    'A bigger file? Open the website and sign in with the same Telegram account.',
    'Fayl kattaroqmi? Saytga o‘sha Telegram hisobingiz bilan kiring.',
    'Файл больше? Откройте сайт и войдите тем же аккаунтом Telegram.',
  ],
  siteToolLimitsBotWebOnly: [
    'This tool runs on the website. Sign in there with your Telegram account.',
    'Bu vosita saytda ishlaydi. Saytga Telegram hisobingiz bilan kiring.',
    'Этот инструмент работает на сайте. Войдите туда через свой Telegram.',
  ],
  siteToolLimitsPlanLabel: ['Free plan', 'Free tarifi', 'Тариф Free'],
  siteToolLimitsPlanValue: [
    '{count} file tasks a week',
    'Haftasiga {count} ta fayl amali',
    '{count} задач с файлами в неделю',
  ],
  siteToolLimitsPlanNote: [
    'Week starts Monday 00:00 Tashkent time. Plus and Premium: no weekly file-task limit.',
    'Hafta dushanba kuni Toshkent vaqti bilan soat 00:00da boshlanadi. Plus va Premium tariflarida fayl amallari uchun haftalik limit yo‘q.',
    'Неделя начинается в понедельник в 00:00 по Ташкенту. На Plus и Premium недельного лимита задач с файлами нет.',
  ],
  siteToolPrivacyNote: [
    'Uploaded files and results are deleted after 24 hours. Download your result before then.',
    'Yuklangan fayllar va natijalar 24 soatdan keyin o‘chiriladi. Natijani shu vaqtgacha yuklab oling.',
    'Загруженные файлы и результаты удаляются через 24 часа. Скачайте результат до этого.',
  ],
  siteToolPrivacyLink: [
    'How we handle your data',
    'Maʼlumotlaringiz qanday saqlanadi',
    'Как мы обращаемся с данными',
  ],
  siteToolFaqTitle: ['Questions about this tool', 'Bu vosita haqida savollar', 'Вопросы об этом инструменте'],
  siteToolEditorMoreLink: ['About the PDF editor', 'PDF muharriri haqida', 'О редакторе PDF'],
  siteToolSignInNote: [
    'You sign in before the task runs: Telegram, Google or email.',
    'Amalni boshlashdan oldin Telegram, Google yoki email orqali kirasiz.',
    'Перед запуском задачи нужно войти: через Telegram, Google или почту.',
  ],

  // Tool groups on the tools index (pages.json tools-index.groups).
  siteGroupOrganize: ['Organize', 'Tartiblash', 'Страницы'],
  siteGroupOptimize: ['Optimize', 'Hajmni kamaytirish', 'Сжатие'],
  siteGroupToPdf: ['Convert to PDF', 'PDFga aylantirish', 'Конвертировать в PDF'],
  siteGroupFromPdf: ['Convert from PDF', 'PDFdan aylantirish', 'Конвертировать из PDF'],
  siteGroupOcr: ['Text recognition (OCR)', 'Matnni tanib olish (OCR)', 'Распознавание текста (OCR)'],
  siteGroupSecurity: ['Passwords', 'Parollar', 'Пароли'],
  siteGroupEdit: ['Edit', 'Tahrirlash', 'Редактирование'],

  // ── Shared AI cards (home, AI hub) ──
  siteAiCardDocsTitle: ['AI documents', 'AI hujjatlar', 'Документы с ИИ'],
  siteAiCardDocsLine: [
    'Describe a topic and get a finished PDF.',
    'Mavzuni yozing va tayyor PDF oling.',
    'Опишите тему и получите готовый PDF.',
  ],
  siteAiCardDocsChip1: ['Up to 35 pages', '35 sahifagacha', 'До 35 страниц'],
  siteAiCardDocsChip2: ['PDF file', 'PDF fayl', 'Файл PDF'],
  siteAiCardDocsChip3: ['uz · ru · en', 'uz · ru · en', 'uz · ru · en'],
  siteAiCardSlidesTitle: ['AI presentations', 'AI taqdimotlar', 'Презентации с ИИ'],
  siteAiCardSlidesLine: [
    'A PowerPoint deck you can still edit.',
    'Keyin ham tahrirlasa bo‘ladigan PowerPoint taqdimot.',
    'Презентация PowerPoint, которую можно править.',
  ],
  siteAiCardSlidesChip1: ['Up to 60 slides', '60 slaydgacha', 'До 60 слайдов'],
  siteAiCardSlidesChip2: ['110 designs', '110 ta dizayn', '110 дизайнов'],
  siteAiCardSlidesChip3: ['Editable .pptx', 'Tahrirlanadigan .pptx', 'Редактируемый .pptx'],
  siteAiCardCvTitle: ['AI CV', 'AI rezyume', 'Резюме с ИИ'],
  siteAiCardCvLine: [
    'From a message, LinkedIn or your old CV.',
    'Xabar, LinkedIn yoki eski rezyume asosida.',
    'Из сообщения, LinkedIn или старого резюме.',
  ],
  siteAiCardCvChip1: ['50 templates', '50 ta shablon', '50 шаблонов'],
  siteAiCardCvChip2: ['1–2 pages', '1–2 sahifa', '1–2 страницы'],
  siteAiCardCvChip3: ['3 ways to start', '3 xil boshlash usuli', '3 способа начать'],
  siteAiCardOpen: ['See how it works', 'Qanday ishlashini ko‘rish', 'Как это работает'],

  // Output language rule, shared by the AI pages.
  siteAiLangRule: [
    'The result is written in the language you pick. If you don’t pick one, it follows the language named in your request, then the language you wrote in, then your account settings. Uzbek is always in Latin script.',
    'Natija siz tanlagan tilda yoziladi. Til tanlanmasa, so‘rovda aytilgan til, keyin so‘rov yozilgan til, so‘ng hisob sozlamalaridagi til olinadi. O‘zbek tilidagi matn doim lotin yozuvida bo‘ladi.',
    'Результат пишется на выбранном вами языке. Если язык не выбран — на языке, названном в запросе, затем на языке самого запроса, затем на языке из настроек аккаунта. Узбекский текст всегда на латинице.',
  ],

  // ── Shared plan cards (home teaser, pricing) — numbers and prices come from `plans` ──
  sitePlanFreeBody: [
    'Every tool, with a weekly allowance',
    'Barcha vositalar, haftalik limit bilan',
    'Все инструменты с недельным лимитом',
  ],
  sitePlanPlusBody: [
    'More each week for regular work',
    'Muntazam ishlash uchun ko‘proq haftalik limit',
    'Больше в неделю для регулярной работы',
  ],
  sitePlanPremiumBody: ['No weekly limits at all', 'Haftalik limit umuman yo‘q', 'Без недельных лимитов'],
  sitePlanPrice: ['{price}', '{price}', '{price}'],
  sitePlanPeriod: ['for 30 days', '30 kunga', 'за 30 дней'],
  sitePlanFreePeriod: ['no payment needed', 'to‘lash shart emas', 'оплата не нужна'],
  sitePlanDiscountPeriod: [
    'for 30 days. Offer ends {date}',
    '30 kunga. Taklif {date}gacha',
    'за 30 дней. Предложение до {date}',
  ],
  sitePlanRegular: ['Regular price {price}', 'Odatdagi narx {price}', 'Обычная цена {price}'],
  // The year paid at once, under the monthly price: the server's yearly price and saving.
  sitePlanYearly: [
    "Or {perMonth} so'm a month, billed {price} so'm once a year (−{percent}%)",
    'Yoki oyiga {perMonth} so‘m — yiliga bir marta {price} so‘m to‘laysiz (−{percent}%)',
    "Или {perMonth} so'm в месяц при оплате {price} so'm сразу за год (−{percent}%)",
  ],
  sitePlanAiDocs: [
    '{count} AI documents a week',
    'Haftasiga {count} ta AI hujjat',
    '{count} документов с ИИ в неделю',
  ],
  sitePlanAiDocsUnlimited: [
    'Unlimited AI documents',
    'Cheksiz AI hujjat',
    'Документы с ИИ без лимита',
  ],
  sitePlanFileTasks: [
    '{count} file tasks a week',
    'Haftasiga {count} ta fayl amali',
    '{count} задач с файлами в неделю',
  ],
  sitePlanFileTasksUnlimited: [
    'Unlimited file tasks',
    'Cheksiz fayl amali',
    'Задачи с файлами без лимита',
  ],
  sitePlanEdits: [
    '{count} AI edits per file',
    'Har bir faylga {count} ta AI tahrir',
    '{count} правок с ИИ на файл',
  ],
  sitePlanEditsUnlimited: ['Unlimited AI edits', 'Cheksiz AI tahrir', 'Правки с ИИ без лимита'],
  sitePlanChannel: [
    'Join our Telegram channels',
    'Telegram kanallarimizga obuna shart',
    'Подписка на наши Telegram-каналы',
  ],
  sitePlanNoChannel: ['No channels to join', 'Kanallarga obuna shart emas', 'Подписка на каналы не нужна'],
  sitePlanFreeButton: ['Get started', 'Boshlash', 'Начать работу'],
  sitePlanPlusButton: ['Choose Plus', 'Plusni tanlash', 'Выбрать Plus'],
  sitePlanPremiumButton: ['Choose Premium', 'Premiumni tanlash', 'Выбрать Premium'],
  sitePlanCurrent: ['Your plan', 'Tarifingiz', 'Ваш тариф'],
  sitePlanNoRenewal: ['No auto-renewal', 'Avtomatik uzaytirilmaydi', 'Без автопродления'],

  // Shared Website / Telegram comparison (home, telegram page).
  siteCompareCaption: [
    'Website and Telegram bot compared',
    'Sayt va Telegram bot farqi',
    'Сайт и Telegram-бот: сравнение',
  ],
  siteCompareColWeb: ['Website', 'Sayt', 'Сайт'],
  siteCompareColBot: ['Telegram bot', 'Telegram bot', 'Telegram-бот'],
  siteCompareRowAccount: ['Account and plan', 'Hisob va tarif', 'Аккаунт и тариф'],
  siteCompareSameAccount: ['The same', 'Bir xil', 'Те же'],
  siteCompareRowSize: ['File size', 'Fayl hajmi', 'Размер файла'],
  siteCompareSizeWeb: ['Up to 200 MB, 1,000 pages', '200 MB va 1 000 sahifagacha', 'До 200 МБ и 1000 страниц'],
  siteCompareSizeBot: ['Up to 20 MB per file', 'Har bir fayl 20 MBgacha', 'До 20 МБ на файл'],
  siteCompareRowTools: ['File tools', 'Fayl vositalari', 'Инструменты для файлов'],
  siteCompareToolsWeb: ['Every tool', 'Barcha vositalar', 'Все инструменты'],
  siteCompareToolsBot: [
    'Most tools; some are web only',
    'Ko‘pchiligi bor, ayrimlari faqat saytda',
    'Большинство; часть только на сайте',
  ],
  siteCompareRowEditor: ['PDF editor', 'PDF muharriri', 'Редактор PDF'],
  siteCompareEditorWeb: ['In the browser', 'Brauzerda', 'В браузере'],
  siteCompareEditorBot: [
    'As a Telegram Mini App',
    'Telegramdagi mini-ilovada',
    'Как мини-приложение Telegram',
  ],
  siteCompareRowAi: [
    'AI documents, slides, CVs',
    'AI hujjat, taqdimot, rezyume',
    'Документы, слайды, резюме с ИИ',
  ],
  siteCompareYes: ['Yes', 'Bor', 'Есть'],

  // File lifecycle (home, help, the privacy policy and the AI CV page). Its last step names what an AI
  // document keeps for its changes (siteToolPrivacyNote speaks for a file tool's own page).
  siteLifecycleTitle: [
    'What happens to your files',
    'Fayllaringiz bilan nima bo‘ladi',
    'Что происходит с файлами',
  ],
  siteLifecycle1Title: ['You upload', 'Fayl yuklaysiz', 'Вы загружаете'],
  siteLifecycle1Text: [
    'The file is used to run your task.',
    'Fayl amalni bajarish uchun ishlatiladi.',
    'Файл используется для вашей задачи.',
  ],
  siteLifecycle1Time: ['Start', 'Boshida', 'Начало'],
  siteLifecycle2Title: ['Result is ready', 'Natija tayyor', 'Результат готов'],
  siteLifecycle2Text: [
    'Download it in the app or get it in Telegram.',
    'Ilovadan yuklab oling yoki Telegramda qabul qiling.',
    'Скачайте его в приложении или получите в Telegram.',
  ],
  siteLifecycle2Time: ['When the task ends', 'Amal tugaganda', 'Когда задача готова'],
  siteLifecycle3Title: ['Deleted', 'O‘chiriladi', 'Удаляется'],
  // Uploads and results go, but not what a change of an AI document needs (document-platform apps/studio/keeping.py).
  siteLifecycle3KeptText: [
    'Uploaded files and results are removed, except those an AI document needs for a change.',
    'Yuklangan fayllar va natijalar o‘chiriladi, faqat AI hujjatni o‘zgartirish uchun kerakli fayllar qoladi.',
    'Загруженные файлы и результаты удаляются, кроме нужных для изменения ИИ-документа.',
  ],
  siteLifecycle3Time: ['After 24 hours', '24 soatdan keyin', 'Через 24 часа'],

  // PDF editor capabilities: shared by home (titles) and the editor page (titles + lines).
  siteEditorCapAddTextTitle: ['Add text', 'Matn qo‘shish', 'Добавить текст'],
  siteEditorCapAddTextLine: [
    'Type new text anywhere on a page.',
    'Sahifaning istalgan joyiga yangi matn yozing.',
    'Напишите текст в любом месте страницы.',
  ],
  siteEditorCapEditTextTitle: ['Edit existing text', 'Mavjud matnni o‘zgartirish', 'Править готовый текст'],
  siteEditorCapEditTextLine: [
    'Change words already in the PDF, in their own font.',
    'PDFdagi so‘zlarni o‘z shriftida o‘zgartiring.',
    'Меняйте слова, которые уже есть в PDF, тем же шрифтом.',
  ],
  siteEditorCapHighlightTitle: ['Highlight', 'Belgilash', 'Выделение'],
  siteEditorCapHighlightLine: [
    'Mark the lines that matter in colour.',
    'Muhim qatorlarni rang bilan belgilang.',
    'Отметьте важные строки цветом.',
  ],
  siteEditorCapAnnotateTitle: ['Notes and drawings', 'Izoh va chizmalar', 'Заметки и рисунки'],
  siteEditorCapAnnotateLine: [
    'Leave notes, shapes and drawings on the page.',
    'Sahifada izoh, shakl va chizmalar qoldiring.',
    'Оставляйте заметки, фигуры и рисунки на странице.',
  ],
  siteEditorCapFormsTitle: ['Fill in forms', 'Formalarni to‘ldirish', 'Заполнение форм'],
  siteEditorCapFormsLine: [
    'Type into the fields of a PDF form; they stay editable.',
    'PDF formadagi maydonlarni to‘ldiring — keyin ham ularni o‘zgartirish mumkin.',
    'Заполните поля PDF-формы — они останутся редактируемыми.',
  ],
  siteEditorCapSignatureTitle: ['Signature image', 'Imzo rasmi', 'Изображение подписи'],
  siteEditorCapSignatureLine: [
    'Place a picture of your signature where it belongs.',
    'Imzongiz rasmini kerakli joyga qo‘ying.',
    'Поставьте изображение подписи в нужное место.',
  ],
  siteEditorCapImagesTitle: [
    'Insert or swap images',
    'Rasm qo‘shish va almashtirish',
    'Вставка и замена картинок',
  ],
  siteEditorCapImagesLine: [
    'Add a logo, photo or stamp, or replace a picture.',
    'Logotip, surat yoki muhr qo‘shing yoki rasmni almashtiring.',
    'Добавьте логотип, фото или печать или замените картинку.',
  ],
  siteEditorCapRedactTitle: ['Redact', 'Maxfiy joylarni yashirish', 'Скрыть данные'],
  siteEditorCapRedactLine: [
    'Black out private details so they cannot be recovered.',
    'Shaxsiy maʼlumotlarni tiklab bo‘lmaydigan qilib yashiring.',
    'Скройте личные данные без возможности восстановления.',
  ],

  // ── 404 (design/pages/not-found.md, H1 from meta.json) ──
  siteNotFoundTitle: ['We couldn’t find that page', 'Bunday sahifa topilmadi', 'Такой страницы нет'],
  siteNotFoundLine: [
    'Check the address, or find the tool you need below.',
    'Manzilni tekshiring yoki kerakli vositani quyida toping.',
    'Проверьте адрес или найдите нужный инструмент ниже.',
  ],
  siteNotFoundPath: ['Address: {path}', 'Manzil: {path}', 'Адрес: {path}'],
  siteNotFoundSearch: ['Search tools', 'Vositalarni qidirish', 'Поиск инструментов'],
  siteNotFoundHome: ['Home', 'Bosh sahifa', 'Главная'],
  siteNotFoundTools: ['All tools', 'Vositalar', 'Инструменты'],
  siteNotFoundAi: ['AI', 'Sunʼiy intellekt', 'ИИ'],
  siteNotFoundHelp: ['Help', 'Yordam', 'Помощь'],

  // ── Home (/{locale}) — design/pages/home.md; H1 from meta.json ──
  siteHomeHeroTitle: [
    'PDF tools, AI documents, slides and CVs in one place',
    'PDF vositalari, AI hujjat, taqdimot va rezyume — hammasi bir joyda',
    'PDF-инструменты, презентации, рефераты и резюме с ИИ в одном месте',
  ],
  siteHomeHeroLead: [
    'Merge, compress, convert and edit PDFs. Or describe what you need and get a document, a presentation or a CV. In English, Uzbek or Russian, on the web and in Telegram.',
    'PDF fayllarni birlashtiring, siqing, aylantiring va tahrirlang. Yoki nima kerakligini yozing: hujjat, taqdimot yoki rezyume tayyor bo‘ladi. O‘zbek, rus va ingliz tillarida — saytda ham, Telegramda ham.',
    'Объединяйте, сжимайте, конвертируйте и редактируйте PDF. Или опишите, что нужно, — и получите документ, презентацию или резюме. На русском, узбекском и английском, на сайте и в Telegram.',
  ],
  siteHomeHeroCta: ['Get started', 'Boshlash', 'Начать работу'],
  siteHomeHeroCtaTelegram: ['Open in Telegram', 'Telegramda ochish', 'Открыть в Telegram'],
  siteHomeHeroChip1: ['Nothing to install', 'Hech narsa o‘rnatmaysiz', 'Ничего не нужно ставить'],
  siteHomeHeroChip2: [
    'Tool files deleted after 24 hours',
    'Vositalardagi fayllar 24 soatdan keyin o‘chiriladi',
    'Файлы инструментов удаляются через 24 часа',
  ],
  siteHomeHeroLangLine: [
    'Works in English, O‘zbekcha and Русский.',
    'O‘zbekcha, Русский va English tillarida ishlaydi.',
    'Работает на русском, узбекском и английском.',
  ],
  // Hero vignette: decorative sample strings, matched to the page language.
  siteHomeVignetteTask: ['Merge PDF · 3 files', 'PDF birlashtirish · 3 ta fayl', 'Объединить PDF · 3 файла'],
  siteHomeVignetteFile1: ['contract.pdf', 'shartnoma.pdf', 'dogovor.pdf'],
  siteHomeVignetteFile2: ['appendix-1.pdf', 'ilova-1.pdf', 'prilozhenie-1.pdf'],
  siteHomeVignetteFile3: ['passport-scan.pdf', 'pasport-skan.pdf', 'pasport-skan.pdf'],
  siteHomeVignetteResult: ['contract-full.pdf', 'shartnoma-toliq.pdf', 'dogovor-polnyj.pdf'],
  siteHomeVignetteStatus: ['Ready', 'Tayyor', 'Готово'],
  siteHomeVignetteDocTitle: ['Rental agreement', 'Ijara shartnomasi', 'Договор аренды'],

  siteHomeToolsTitle: [
    'Pick a tool and get to work',
    'Vositani tanlang va ishga kirishing',
    'Выберите инструмент и начинайте',
  ],
  siteHomeToolsIntro: [
    'Every tool opens on its own page with the steps and limits. All of them are on every plan.',
    'Har bir vositaning o‘z sahifasi bor: qanday ishlatish va limitlar o‘sha yerda yozilgan. Barcha vositalar har bir tarifda bor.',
    'У каждого инструмента своя страница с шагами и ограничениями. Все они есть на любом тарифе.',
  ],
  siteHomeToolsAll: ['See all tools', 'Barcha vositalar', 'Все инструменты'],

  siteHomeAiTitle: [
    'Describe it, get the document',
    'Yozing — hujjat tayyor',
    'Опишите — получите документ',
  ],
  siteHomeAiIntro: [
    'Three AI services that write for you. You check the result and refine it with AI edits.',
    'Siz uchun matn yozadigan uchta AI xizmati. Natijani tekshirasiz va AI tahrir bilan sayqal berasiz.',
    'Три сервиса с ИИ, которые пишут за вас. Вы проверяете результат и уточняете его правками.',
  ],

  siteHomeEditorTitle: ['Edit the PDF itself', 'PDFning o‘zini tahrirlang', 'Правьте сам PDF'],
  siteHomeEditorIntro: [
    'Fix a typo, fill in a form or add your signature image without converting the file. In the browser or inside Telegram.',
    'Faylni boshqa formatga o‘tkazmasdan xatoni tuzating, formani to‘ldiring yoki imzo rasmini qo‘ying. Brauzerda yoki Telegram ichida.',
    'Исправьте опечатку, заполните форму или поставьте изображение подписи, не конвертируя файл. В браузере или прямо в Telegram.',
  ],
  siteHomeEditorCta: ['Open the PDF editor', 'PDF muharririni ochish', 'Открыть редактор PDF'],

  siteHomeTelegramTitle: [
    'The same account in Telegram',
    'Telegramda ham o‘sha hisob',
    'Тот же аккаунт в Telegram',
  ],
  siteHomeTelegramIntro: [
    'Send a file to the bot from your phone and get the result in the chat. Your plan and history are shared with the website.',
    'Telefondan botga fayl yuboring va natijani chatda oling. Tarif va tarix sayt bilan umumiy.',
    'Отправьте файл боту с телефона и получите результат в чате. Тариф и история общие с сайтом.',
  ],
  siteHomeTelegramCta: ['About the bot', 'Bot haqida', 'О боте'],

  siteHomeStepsTitle: ['How it works', 'Qanday ishlaydi', 'Как это работает'],
  siteHomeStep1Title: ['Add a file or a request', 'Fayl yoki so‘rov qo‘shing', 'Добавьте файл или запрос'],
  siteHomeStep1Text: [
    'Upload a PDF, Word file or photos, or write what document you need.',
    'PDF, Word fayl yoki suratlarni yuklang. Yoki qanday hujjat kerakligini yozing.',
    'Загрузите PDF, файл Word или фото либо напишите, какой документ нужен.',
  ],
  siteHomeStep2Title: ['Check and start', 'Tekshiring va boshlang', 'Проверьте и запустите'],
  siteHomeStep2Text: [
    'See what the task will do and whether it uses your weekly allowance, then start it.',
    'Amal nima qilishini va haftalik limitdan sarflanadimi-yo‘qmi, ko‘ring. Keyin boshlang.',
    'Посмотрите, что сделает задача и расходует ли она недельный лимит, и запустите её.',
  ],
  siteHomeStep3Title: ['Download the result', 'Natijani yuklab oling', 'Скачайте результат'],
  siteHomeStep3Text: [
    'Save it to your device or get it in Telegram. The result file is deleted after 24 hours.',
    'Qurilmangizga saqlang yoki Telegramda oling. Tayyor fayl 24 soatdan keyin o‘chiriladi.',
    'Сохраните на устройство или получите в Telegram. Файл результата удаляется через 24 часа.',
  ],

  siteHomePrivacyTitle: [
    'What we keep, and for how long',
    'Nimani va qancha muddat saqlaymiz',
    'Что мы храним и сколько',
  ],
  siteHomePrivacyIntro: [
    'Concrete rules instead of badges: what we keep, for how long, and why.',
    'Chiroyli nishonlar emas, aniq qoidalar: nimani, qancha muddat va nima uchun saqlaymiz.',
    'Вместо значков — конкретные правила: что мы храним, сколько и зачем.',
  ],
  siteHomeFactAnalyticsTitle: ['No analytics', 'Analitika yo‘q', 'Без аналитики'],
  siteHomeFactAnalyticsText: [
    'No analytics or advertising trackers. Only the storage the site needs to work, such as your sign-in.',
    'Analitika va reklama trekerlari yo‘q. Brauzerda faqat sayt ishlashi uchun kerakli narsalar saqlanadi, masalan, kirganingiz haqidagi maʼlumot.',
    'Никакой аналитики и рекламных трекеров. Только то, без чего сайт не работает, например вход в аккаунт.',
  ],
  siteHomeFactSignInTitle: ['Your sign-in', 'Kirish usuli', 'Ваш вход'],
  siteHomeFactSignInText: [
    'Sign in with Telegram, Google, or email and a password. One account for the website, the bot and the Mini App.',
    'Telegram, Google yoki email va parol bilan kiring. Sayt, bot va mini-ilova uchun hisob bitta.',
    'Входите через Telegram, Google или по почте и паролю. Один аккаунт для сайта, бота и мини-приложения.',
  ],
  siteHomeFactAiTitle: [
    'AI: kept for changes',
    'AI: o‘zgartirish uchun saqlanadi',
    'ИИ: хранится для правок',
  ],
  siteHomeFactAiText: [
    'A document’s request and text, and what was read from its files, stay in your account so you can ask for changes; a copy kept for quality review is deleted after 30 days.',
    'Hujjat so‘rovi, matni va fayllaridan o‘qilgan maʼlumotlar keyin o‘zgartirish so‘rashingiz uchun hisobingizda saqlanadi. Sifatni tekshirish uchun olingan nusxa 30 kundan keyin o‘chiriladi.',
    'Запрос и текст документа, а также то, что прочитано из его файлов, хранятся в вашем аккаунте, чтобы вы могли попросить изменения; копия для проверки качества удаляется через 30 дней.',
  ],
  siteHomePrivacyLink: [
    'Read the privacy policy',
    'Maxfiylik siyosatini o‘qish',
    'Читать политику конфиденциальности',
  ],

  siteHomePricingTitle: [
    'Plans that differ only in weekly volume',
    'Tariflar faqat haftalik limitda farq qiladi',
    'Тарифы отличаются только объёмом в неделю',
  ],
  siteHomePricingIntro: [
    'Every tool is on every plan. Paid plans last 30 days and do not renew on their own.',
    'Barcha vositalar har bir tarifda bor. Pullik tariflar 30 kun amal qiladi va o‘z-o‘zidan uzaytirilmaydi.',
    'Все инструменты есть на любом тарифе. Платные тарифы действуют 30 дней и не продлеваются сами.',
  ],
  siteHomePricingLink: ['See plans and prices', 'Tariflar va narxlar', 'Тарифы и цены'],

  siteHomeFaqTitle: ['Common questions', 'Ko‘p so‘raladigan savollar', 'Частые вопросы'],

  siteHomeFinalTitle: [
    'Start with the file in front of you',
    'Qo‘lingizdagi fayldan boshlang',
    'Начните с файла, который под рукой',
  ],
  siteHomeFinalLine: [
    'Sign in with Telegram, Google or email, and run your first task.',
    'Telegram, Google yoki email orqali kiring va birinchi amalni bajaring.',
    'Войдите через Telegram, Google или почту и запустите первую задачу.',
  ],

  // ── Tools index (/{locale}/tools) — design/pages/tools-index.md ──
  siteToolsHeroTitle: ['PDF tools', 'PDF vositalari', 'Инструменты для PDF'],
  siteToolsHeroLead: [
    'Seventeen file tools and an editor. Pick one, add your file and download the result.',
    '17 ta fayl vositasi va PDF muharriri. Vositani tanlang, fayl qo‘shing va natijani yuklab oling.',
    'Семнадцать инструментов для файлов и редактор. Выберите нужный, добавьте файл и скачайте результат.',
  ],
  siteToolsSearch: ['Search tools', 'Vositani qidirish', 'Найти инструмент'],
  siteToolsFilterLabel: ['Filter by group', 'Guruh bo‘yicha', 'Фильтр по группам'],
  siteToolsFilterAll: ['All', 'Hammasi', 'Все'],
  siteToolsResultCount: [
    'Tools found: {count}',
    'Topilgan vositalar: {count}',
    'Найдено инструментов: {count}',
  ],
  siteToolsEmpty: [
    'No tool matches “{query}”. Try “merge”, “word” or “jpg”.',
    '«{query}» bo‘yicha vosita topilmadi. «birlashtirish», «word» yoki «jpg» deb yozib ko‘ring.',
    'По запросу «{query}» ничего нет. Попробуйте «объединить», «word» или «jpg».',
  ],
  siteToolsEmptyLink: ['Show all tools', 'Barcha vositalarni ko‘rsatish', 'Показать все инструменты'],
  siteToolsBotLabel: ['Also in Telegram', 'Telegramda ham bor', 'Есть и в Telegram'],
  siteToolsWebOnlyLabel: ['Website only', 'Faqat saytda', 'Только на сайте'],
  siteToolsLimitsTitle: [
    'Limits for every tool',
    'Barcha vositalar uchun limitlar',
    'Ограничения для всех инструментов',
  ],
  siteToolsAiTitle: [
    'Need a document, not a tool?',
    'Vosita emas, hujjat kerakmi?',
    'Нужен не инструмент, а документ?',
  ],
  siteToolsAiLine: [
    'Describe a topic and get a PDF, a PowerPoint deck or a CV written with AI.',
    'Mavzuni yozing va AI yordamida PDF, PowerPoint taqdimot yoki rezyume oling.',
    'Опишите тему — и получите PDF, презентацию PowerPoint или резюме, написанные с ИИ.',
  ],
  siteToolsAiButton: ['Explore AI services', 'AI xizmatlarini ko‘rish', 'Сервисы с ИИ'],

  // ── PDF editor (/{locale}/pdf-editor) — design/pages/pdf-editor.md; H1 from meta.json ──
  siteEditorHeroTitle: ['Edit PDF files online', 'PDF faylni onlayn tahrirlash', 'Онлайн-редактор PDF'],
  siteEditorHeroLead: [
    'Change text, fill in forms, add notes, images or a signature image, and black out private details. Right on the page, in the browser or in Telegram.',
    'Matnni o‘zgartiring, formani to‘ldiring, izoh, rasm yoki imzo rasmini qo‘shing, shaxsiy maʼlumotlarni yashiring. Bevosita sahifaning o‘zida — brauzerda yoki Telegramda.',
    'Меняйте текст, заполняйте формы, добавляйте заметки, картинки и изображение подписи, скрывайте личные данные. Прямо на странице, в браузере или в Telegram.',
  ],
  siteEditorHeroCta: ['Open the PDF editor', 'PDF muharririni ochish', 'Открыть редактор PDF'],
  siteEditorHeroCtaTelegram: ['Open in Telegram', 'Telegramda ochish', 'Открыть в Telegram'],
  siteEditorCapsTitle: [
    'What you can do in the editor',
    'Muharrirda nimalar qilish mumkin',
    'Что можно сделать в редакторе',
  ],
  siteEditorHowTitle: ['How to edit a PDF', 'PDF qanday tahrirlanadi', 'Как отредактировать PDF'],
  siteEditorStep1Title: ['Open your PDF', 'PDFni oching', 'Откройте PDF'],
  siteEditorStep1Text: [
    'Upload a PDF on the website or open the editor from the Telegram bot.',
    'Saytga PDF yuklang yoki muharrirni Telegram botdan oching.',
    'Загрузите PDF на сайте или откройте редактор из Telegram-бота.',
  ],
  siteEditorStep2Title: ['Make your changes', 'O‘zgartirish kiriting', 'Внесите правки'],
  siteEditorStep2Text: [
    'Pick a tool on the toolbar and work on the page itself. Undo is always there.',
    'Paneldan kerakli vositani tanlang va to‘g‘ridan-to‘g‘ri sahifada ishlang. Xato qilsangiz, har doim ortga qaytarish mumkin.',
    'Выберите инструмент на панели и работайте прямо на странице. Отменить можно всегда.',
  ],
  siteEditorStep3Title: ['Save the new PDF', 'Yangi PDFni saqlang', 'Сохраните новый PDF'],
  siteEditorStep3Text: [
    'Download the edited file. Your original stays as it was.',
    'Tahrirlangan faylni yuklab oling. Asl fayl o‘zgarmaydi.',
    'Скачайте отредактированный файл. Исходный останется как был.',
  ],
  siteEditorChannelsTitle: [
    'In the browser or inside Telegram',
    'Brauzerda yoki Telegram ichida',
    'В браузере или прямо в Telegram',
  ],
  siteEditorChannelsIntro: [
    'The editor opens on the website and as a Telegram Mini App. Both use the same account and plan.',
    'Muharrir saytda va Telegramdagi mini-ilovada ochiladi. Ikkalasida ham hisob va tarif bitta.',
    'Редактор открывается на сайте и как мини-приложение Telegram. Аккаунт и тариф в обоих случаях одни.',
  ],
  siteEditorChanColWeb: ['Website', 'Sayt', 'Сайт'],
  siteEditorChanColMiniApp: ['Telegram Mini App', 'Telegram mini-ilovasi', 'Мини-приложение Telegram'],
  siteEditorChanRowWhere: ['Where it opens', 'Qayerda ochiladi', 'Где открывается'],
  siteEditorChanWhereWeb: ['Any modern browser', 'Istalgan zamonaviy brauzer', 'Любой современный браузер'],
  siteEditorChanWhereMiniApp: ['Inside Telegram', 'Telegram ichida', 'Внутри Telegram'],
  siteEditorChanRowAccount: ['Account and plan', 'Hisob va tarif', 'Аккаунт и тариф'],
  siteEditorChanAccountSame: ['The same', 'Bir xil', 'Те же'],
  siteEditorPlansTitle: ['The editor and your plan', 'Muharrir va tarifingiz', 'Редактор и ваш тариф'],
  siteEditorPlansBody: [
    'The editor is on every plan. On the Free plan, downloading an edited PDF uses a file task from your {freeFiles} a week. Plus and Premium have no weekly file-task limit.',
    'Muharrir barcha tariflarda bor. Free tarifida tahrirlangan PDFni yuklab olsangiz, haftalik {freeFiles} ta fayl amalidan biri sarflanadi. Plus va Premium tariflarida fayl amallari uchun haftalik limit yo‘q.',
    'Редактор есть на всех тарифах. На тарифе Free скачивание отредактированного PDF расходует одну задачу с файлами из недельного лимита ({freeFiles}). На Plus и Premium недельного лимита задач нет.',
  ],
  siteEditorPrivacyNote: [
    'Files are deleted after 24 hours. Redaction removes the selected content from the file itself; it doesn’t just cover it.',
    'Fayllar 24 soatdan keyin o‘chiriladi. Yashirish tanlangan qismni faylning o‘zidan olib tashlaydi, shunchaki ustini yopmaydi.',
    'Файлы удаляются через 24 часа. Скрытие удаляет выбранный фрагмент из самого файла, а не просто закрашивает его.',
  ],
  siteEditorFaqTitle: [
    'Questions about the PDF editor',
    'PDF muharriri haqida savollar',
    'Вопросы о редакторе PDF',
  ],

  // ── AI hub (/{locale}/ai) — design/pages/ai-hub.md ──
  // uz H1 changed from meta.json: it repeated the ai-documents H1 word for word.
  siteAiHubHeroTitle: [
    'Create documents with AI',
    'Sunʼiy intellekt bilan hujjat, taqdimot va rezyume tayyorlash',
    'Документы, презентации и резюме с ИИ',
  ],
  siteAiHubHeroLead: [
    'Describe what you need in English, Uzbek or Russian. Get a PDF document, an editable PowerPoint deck or a CV, then refine it with AI edits.',
    'Nima kerakligini o‘zbek, rus yoki ingliz tilida yozing. PDF hujjat, tahrirlanadigan PowerPoint taqdimot yoki rezyume oling va AI tahrir bilan sayqallang.',
    'Опишите, что нужно, на русском, узбекском или английском. Получите PDF-документ, редактируемую презентацию PowerPoint или резюме и доработайте их правками с ИИ.',
  ],
  siteAiHubHeroCta: ['Create with AI', 'AI bilan yaratish', 'Создать с ИИ'],
  siteAiHubHeroCtaTelegram: ['Open in Telegram', 'Telegramda ochish', 'Открыть в Telegram'],
  siteAiHubServicesTitle: [
    'Three services, one account',
    'Uchta xizmat, bitta hisob',
    'Три сервиса, один аккаунт',
  ],
  siteAiHubServicesIntro: [
    'Each one asks for what it needs, shows you the plan first where it helps, and gives you a file you can keep working on.',
    'Har bir xizmat kerakli maʼlumotni o‘zi so‘raydi, kerak bo‘lsa avval rejani ko‘rsatadi va keyin ham ustida ishlash mumkin bo‘lgan fayl beradi.',
    'Каждый спросит то, что нужно, где полезно — сначала покажет план, и выдаст файл, с которым можно работать дальше.',
  ],
  siteAiHubReferatLine: [
    'Writing a report for your studies? See how to prepare a referat draft.',
    'Referat yoki mustaqil ish yozyapsizmi? Referat qoralamasi qanday tayyorlanishini ko‘ring.',
    'Пишете реферат? Посмотрите, как подготовить черновик.',
  ],
  siteAiHubEditsTitle: [
    'Not quite right? Ask for an edit',
    'Nimadir yoqmadimi? Tahrir so‘rang',
    'Что-то не так? Попросите правку',
  ],
  siteAiHubEditsBody: [
    'Write what to change in plain words: shorten a section, add an example, rewrite slide 6. You get an updated file each time.',
    'Nimani o‘zgartirish kerakligini oddiy so‘zlar bilan yozing: bo‘limni qisqartiring, misol qo‘shing, 6-slaydni qayta yozing. Har safar yangilangan fayl olasiz.',
    'Напишите обычными словами, что изменить: сократить раздел, добавить пример, переписать 6-й слайд. Каждый раз вы получаете обновлённый файл.',
  ],
  siteAiHubEditsPrompt: [
    'Make slide 6 shorter and add an example',
    '6-slaydni qisqartiring va misol qo‘shing',
    'Сократи 6-й слайд и добавь пример',
  ],
  siteAiHubEditsPlans: [
    'AI edits per file: 3 on Free, 10 on Plus, unlimited on Premium.',
    'Har bir faylga AI tahrir: Free tarifida 3 ta, Plusda 10 ta, Premiumda cheksiz.',
    'Правок с ИИ на один файл: Free — 3, Plus — 10, Premium — без лимита.',
  ],
  siteAiLimitsTitle: ['AI limits by plan', 'Tariflar bo‘yicha AI limitlari', 'Лимиты ИИ по тарифам'],
  siteAiLimitsCaption: [
    'A week starts Monday 00:00 Tashkent time. Documents, presentations and CVs all count as AI documents.',
    'Hafta dushanba kuni Toshkent vaqti bilan soat 00:00da boshlanadi. Hujjat, taqdimot va rezyume — hammasi AI hujjat hisoblanadi.',
    'Неделя начинается в понедельник в 00:00 по Ташкенту. Документы, презентации и резюме считаются документами с ИИ.',
  ],
  siteAiLimitsOutlineNote: [
    'Planning an outline doesn’t count. A task that fails gives its place back.',
    'Reja tuzish limitdan sarflanmaydi. Amal xato bilan tugasa, limit qaytariladi.',
    'Составление плана не считается. Задача, завершившаяся ошибкой, возвращает лимит.',
  ],
  siteAiGuideTitle: ['Write better requests', 'So‘rovni yaxshiroq yozing', 'Пишите запросы точнее'],
  siteAiGuideLine: [
    'Topic, audience, length, language and structure: five things that make the result closer to what you want.',
    'Mavzu, auditoriya, hajm, til va tuzilma — natija siz kutgandek chiqishi uchun shu beshtasini yozing.',
    'Тема, аудитория, объём, язык и структура — пять вещей, которые приближают результат к задуманному.',
  ],
  siteAiGuideButton: ['Open the prompt guide', 'Qo‘llanmani ochish', 'Открыть руководство'],
  siteAiDataNote: [
    'AI requests are processed by OpenAI. A document’s request and text, and what was read from the files it was made from, stay in your account so you can ask for changes later; a copy of requests and results is kept 30 days for quality review, then deleted. Uploaded files are deleted after 24 hours, unless a document needs them for a change.',
    'AI so‘rovlari OpenAI orqali qayta ishlanadi. Hujjat so‘rovi, matni va u yaratilgan fayllardan o‘qilgan maʼlumotlar keyin o‘zgartirish so‘rashingiz uchun hisobingizda saqlanadi. So‘rov va natijalar nusxasi sifatni tekshirish uchun 30 kun saqlanadi, keyin o‘chiriladi. Yuklangan fayllar 24 soatdan keyin o‘chiriladi, faqat hujjatni o‘zgartirish uchun kerak bo‘lganlari qoladi.',
    'Запросы к ИИ обрабатывает OpenAI. Запрос и текст документа, а также то, что прочитано из файлов, по которым он сделан, хранятся в вашем аккаунте, чтобы вы могли позже попросить изменения; копия запросов и результатов хранится 30 дней для проверки качества, затем удаляется. Загруженные файлы удаляются через 24 часа, если они не нужны для изменения документа.',
  ],
  siteAiLanguagesTitle: [
    'English, Uzbek or Russian',
    'O‘zbek, rus yoki ingliz tilida',
    'На русском, узбекском или английском',
  ],
  siteAiLimitsNoteFree: [
    'On Free: 3 AI edits per file',
    'Free: har bir faylga 3 ta AI tahrir',
    'На Free: 3 правки на файл',
  ],
  siteAiLimitsNotePlus: [
    'On Plus: 10 AI edits per file',
    'Plus: har bir faylga 10 ta AI tahrir',
    'На Plus: 10 правок на файл',
  ],
  siteAiLimitsNotePremium: [
    'On Premium: unlimited edits',
    'Premium: cheksiz tahrir',
    'На Premium: правки без лимита',
  ],

  // ── AI documents (/{locale}/ai/documents) — H1 from meta.json ──
  siteAiDocsHeroTitle: [
    'AI document generator',
    'Sunʼiy intellekt bilan hujjat tayyorlash',
    'Документ по теме с помощью ИИ',
  ],
  siteAiDocsHeroLead: [
    'Write a topic and who it is for. Check the outline, then get a finished PDF of up to 35 pages: a guide, a report, an essay or lesson notes.',
    'Mavzuni va kim uchun ekanini yozing. Rejani tekshiring va 35 sahifagacha tayyor PDF oling: qo‘llanma, hisobot, esse yoki dars matni.',
    'Напишите тему и для кого текст. Проверьте план и получите готовый PDF до 35 страниц: пособие, доклад, эссе или конспект урока.',
  ],
  siteAiDocsHeroCta: ['Create a document', 'Hujjat yaratish', 'Создать документ'],
  siteAiDocsHeroChip1: ['Up to 35 pages', '35 sahifagacha', 'До 35 страниц'],
  siteAiDocsHeroChip2: ['uz · ru · en', 'uz · ru · en', 'uz · ru · en'],
  siteAiDocsHeroChip3: ['PDF file', 'PDF fayl', 'Файл PDF'],
  siteAiDocsHowTitle: [
    'How to create a document with AI',
    'AI bilan hujjat qanday tayyorlanadi',
    'Как создать документ с ИИ',
  ],
  siteAiDocsStep1Title: ['Describe the topic', 'Mavzuni yozing', 'Опишите тему'],
  siteAiDocsStep1Text: [
    'Say what it is about, for whom, how long and in which language. Add your notes or files if you have them.',
    'Nima haqida, kim uchun, qancha hajmda va qaysi tilda ekanini yozing. Qaydlaringiz yoki fayllaringiz bo‘lsa, qo‘shing.',
    'Укажите, о чём текст, для кого, какого объёма и на каком языке. Добавьте свои заметки или файлы, если они есть.',
  ],
  siteAiDocsStep2Title: ['Check the outline', 'Rejani tekshiring', 'Проверьте план'],
  siteAiDocsStep2Text: [
    'Look over the planned sections before the document is written. Planning doesn’t use your weekly limit.',
    'Hujjat yozilishidan oldin rejadagi bo‘limlarni ko‘rib chiqing. Reja tuzish haftalik limitdan sarflanmaydi.',
    'Просмотрите разделы плана до того, как документ будет написан. План не расходует недельный лимит.',
  ],
  siteAiDocsStep3Title: ['Download and refine', 'Yuklab oling va sayqallang', 'Скачайте и доработайте'],
  siteAiDocsStep3Text: [
    'Get the PDF. If something needs changing, ask for an AI edit instead of starting over.',
    'PDFni oling. Biror joyini o‘zgartirish kerak bo‘lsa, qaytadan boshlamang — AI tahrir so‘rang.',
    'Получите PDF. Если нужно что-то изменить, попросите правку с ИИ, а не начинайте заново.',
  ],
  siteAiDocsLanguagesIntro: [
    'One request, three possible languages. Here is the same heading as it comes out in each.',
    'Bitta so‘rov — tanlash uchun uchta til. Mana bir sarlavhaning har bir tildagi ko‘rinishi.',
    'Один запрос — три языка на выбор. Вот как один и тот же заголовок выглядит на каждом.',
  ],
  // Language tiles: the same sample heading in each language; identical in every UI locale on purpose.
  siteAiSampleHeadingEn: [
    'Climate change and farming in Central Asia',
    'Climate change and farming in Central Asia',
    'Climate change and farming in Central Asia',
  ],
  siteAiSampleHeadingUz: [
    'Markaziy Osiyoda iqlim o‘zgarishi va qishloq xo‘jaligi',
    'Markaziy Osiyoda iqlim o‘zgarishi va qishloq xo‘jaligi',
    'Markaziy Osiyoda iqlim o‘zgarishi va qishloq xo‘jaligi',
  ],
  siteAiSampleHeadingRu: [
    'Изменение климата и сельское хозяйство в Центральной Азии',
    'Изменение климата и сельское хозяйство в Центральной Азии',
    'Изменение климата и сельское хозяйство в Центральной Азии',
  ],
  siteAiDocsExamplesTitle: [
    'Pages made with {brand}',
    '{brand}da tayyorlangan sahifalar',
    'Страницы, созданные в {brand}',
  ],
  siteAiDocsExamplesIntro: [
    'Covers and inner pages from real documents. Your result follows your topic and request.',
    'Haqiqiy hujjatlarning titul va ichki sahifalari. Natija mavzu va so‘rovingizga qarab bo‘ladi.',
    'Обложки и страницы из настоящих документов. Ваш результат зависит от темы и запроса.',
  ],
  siteAiDocsExamplesSoon: [
    'Examples will appear here soon.',
    'Namunalar tez orada shu yerda bo‘ladi.',
    'Примеры скоро появятся здесь.',
  ],
  siteAiDocsLimitsTitle: [
    'How many documents a week',
    'Haftasiga nechta hujjat',
    'Сколько документов в неделю',
  ],
  siteAiDocsFaqTitle: [
    'Questions about AI documents',
    'AI hujjatlar haqida savollar',
    'Вопросы о документах с ИИ',
  ],
  siteGalleryAlt: ['{name} design', '«{name}» dizayni', 'Дизайн «{name}»'],

  // ── Referat (/{locale}/ai/referat) — proposed page, keywords.md §3; H1 from meta.json ──
  siteAiReferatHeroTitle: [
    'Write a report with AI',
    'Sunʼiy intellekt yordamida referat tayyorlash',
    'Написать реферат с помощью ИИ',
  ],
  siteAiReferatHeroLead: [
    'Enter your topic and get a draft with a plan, introduction, sections and conclusion, as a PDF of up to 35 pages. Then make it your own.',
    'Mavzuni yozing va 35 sahifagacha PDF qoralama oling: reja, kirish, bo‘limlar va xulosa bilan. Keyin uni o‘z so‘zlaringiz bilan qayta ishlang.',
    'Напишите тему и получите черновик реферата с планом, введением, главами и заключением — PDF до 35 страниц. Дальше доработайте его сами.',
  ],
  siteAiReferatHeroCta: ['Prepare a draft', 'Qoralama tayyorlash', 'Подготовить черновик'],
  siteAiReferatHeroChip1: ['Up to 35 pages', '35 sahifagacha', 'До 35 страниц'],
  siteAiReferatHeroChip2: ['Plan you can check', 'Rejani oldindan ko‘rasiz', 'План можно проверить'],
  siteAiReferatHeroChip3: ['uz · ru · en', 'uz · ru · en', 'uz · ru · en'],
  siteAiReferatHowTitle: [
    'How to prepare a referat draft',
    'Referat qoralamasi qanday tayyorlanadi',
    'Как подготовить черновик реферата',
  ],
  siteAiReferatStep1Title: ['Give the topic and size', 'Mavzu va hajmni yozing', 'Укажите тему и объём'],
  siteAiReferatStep1Text: [
    'Name the subject, the number of pages and the language. Add your teacher’s requirements if you have them.',
    'Mavzu, sahifa soni va tilni yozing. O‘qituvchingizning talablari bo‘lsa, ularni ham qo‘shing.',
    'Назовите предмет, число страниц и язык. Добавьте требования преподавателя, если они есть.',
  ],
  siteAiReferatStep2Title: ['Check the plan', 'Rejani tekshiring', 'Проверьте план'],
  siteAiReferatStep2Text: [
    'See the planned sections first and change them before the text is written.',
    'Avval rejadagi bo‘limlarni ko‘ring va matn yozilishidan oldin o‘zgartiring.',
    'Сначала посмотрите разделы плана и поправьте их до того, как текст будет написан.',
  ],
  siteAiReferatStep3Title: ['Review and rework', 'Tekshiring va qayta ishlang', 'Проверьте и переработайте'],
  siteAiReferatStep3Text: [
    'Read the draft, check every fact and rewrite it in your own words before you hand anything in.',
    'Qoralamani o‘qing, har bir faktni tekshiring va topshirishdan oldin o‘z so‘zlaringiz bilan qayta yozing.',
    'Прочитайте черновик, проверьте каждый факт и перепишите своими словами, прежде чем что-то сдавать.',
  ],
  siteAiReferatStructureTitle: [
    'What the draft is made of',
    'Qoralama nimalardan iborat',
    'Из чего состоит черновик',
  ],
  siteAiReferatStructureIntro: [
    'The usual parts of a student report, in the order your request asks for.',
    'Referatning odatiy qismlari — so‘rovingizda ko‘rsatilgan tartibda.',
    'Обычные части студенческого реферата — в том порядке, который вы попросите.',
  ],
  siteAiReferatPartPlan: ['Plan', 'Reja', 'План'],
  siteAiReferatPartIntro: ['Introduction', 'Kirish', 'Введение'],
  siteAiReferatPartBody: ['Main sections', 'Asosiy qism bo‘limlari', 'Основные главы'],
  siteAiReferatPartConclusion: ['Conclusion', 'Xulosa', 'Заключение'],
  siteAiReferatSourcesNote: [
    'If you need a list of literature, ask for it in your request and check every item yourself: AI can name sources that don’t exist.',
    'Adabiyotlar ro‘yxati kerak bo‘lsa, so‘rovda yozing va har bir manbani o‘zingiz tekshiring: AI aslida yo‘q manbalarni ham to‘qib chiqarishi mumkin.',
    'Если нужен список литературы, попросите его в запросе и проверьте каждый пункт сами: ИИ может назвать источники, которых не существует.',
  ],
  siteAiReferatTitlePageNote: [
    'Add the title page your institution asks for in the PDF editor or in Word.',
    'Taʼlim muassasangiz talab qiladigan titul varag‘ini PDF muharririda yoki Wordda qo‘shing.',
    'Титульный лист по требованиям вашего вуза добавьте в редакторе PDF или в Word.',
  ],
  siteAiReferatMustaqilTitle: [
    'Self-study assignments too',
    'Mustaqil ish ham tayyorlanadi',
    'Подходит и для самостоятельной работы',
  ],
  siteAiReferatMustaqilBody: [
    'The same flow works for a mustaqil ish: name the subject and the questions you were given, check the plan, and get a draft to work from.',
    'Mustaqil ish uchun ham xuddi shunday: fan va berilgan savollarni yozing, rejani tekshiring va ustida ishlash uchun qoralama oling.',
    'Так же можно подготовить самостоятельную работу: назовите предмет и вопросы задания, проверьте план и получите черновик для работы.',
  ],
  siteAiReferatHonestTitle: ['Use it honestly', 'Halol foydalaning', 'Используйте честно'],
  siteAiReferatHonest1: [
    'Check your institution’s rules on AI help before you start.',
    'Boshlashdan oldin taʼlim muassasangizning AI yordami haqidagi qoidalarini bilib oling.',
    'Перед началом узнайте правила вашего вуза о помощи ИИ.',
  ],
  siteAiReferatHonest2: [
    'Treat the result as a draft. Rewrite it in your own words and add your own thinking.',
    'Natijani qoralama deb biling. Uni o‘z so‘zlaringiz bilan qayta yozing va fikringizni qo‘shing.',
    'Считайте результат черновиком. Перепишите его своими словами и добавьте собственные мысли.',
  ],
  siteAiReferatHonest3: [
    'Verify facts, dates and sources. We don’t promise originality or any plagiarism-check score.',
    'Fakt, sana va manbalarni tekshiring. Matn originalligi yoki antiplagiat natijasini vaʼda qilmaymiz.',
    'Проверяйте факты, даты и источники. Мы не обещаем оригинальность и результат проверки на антиплагиат.',
  ],
  siteAiReferatSlidesTitle: ['Slides for the defence', 'Himoya uchun taqdimot', 'Слайды для защиты'],
  siteAiReferatSlidesLine: [
    'Turn the same topic into an editable PowerPoint deck of up to 60 slides.',
    'Shu mavzu bo‘yicha 60 slaydgacha tahrirlanadigan PowerPoint taqdimot tayyorlang.',
    'Сделайте по той же теме редактируемую презентацию PowerPoint до 60 слайдов.',
  ],
  siteAiReferatSlidesButton: ['Make a presentation', 'Taqdimot tayyorlash', 'Сделать презентацию'],
  siteAiReferatLimitsTitle: [
    'How many drafts a week',
    'Haftasiga nechta qoralama',
    'Сколько черновиков в неделю',
  ],
  siteAiReferatFaqTitle: [
    'Questions about referat drafts',
    'Referat qoralamasi haqida savollar',
    'Вопросы о черновиках рефератов',
  ],

  // ── AI presentations (/{locale}/ai/slides) ──
  // ru H1 changed from meta.json: "за несколько минут" promised a speed the product does not state.
  siteAiSlidesHeroTitle: [
    'AI presentation maker',
    'Sunʼiy intellekt bilan taqdimot tayyorlash',
    'Сделать презентацию с помощью ИИ',
  ],
  siteAiSlidesHeroLead: [
    'Give a topic, pick one of 110 designs and get a PowerPoint deck of up to 60 slides. Every slide stays editable, in the deck editor or in PowerPoint.',
    'Mavzuni yozing, 110 ta dizayndan birini tanlang va 60 slaydgacha PowerPoint taqdimot oling. Har bir slaydni slayd muharririda yoki PowerPointda tahrirlash mumkin.',
    'Напишите тему, выберите один из 110 дизайнов и получите презентацию PowerPoint до 60 слайдов. Каждый слайд можно править в редакторе слайдов или в PowerPoint.',
  ],
  siteAiSlidesHeroCta: ['Create a presentation', 'Taqdimot yaratish', 'Создать презентацию'],
  siteAiSlidesHeroChip1: ['Up to 60 slides', '60 slaydgacha', 'До 60 слайдов'],
  siteAiSlidesHeroChip2: ['110 designs', '110 ta dizayn', '110 дизайнов'],
  siteAiSlidesHeroChip3: ['Editable .pptx', 'Tahrirlanadigan .pptx', 'Редактируемый .pptx'],
  siteAiSlidesVignetteChip: ['Slide 4 of 18', '18 ta slayddan 4-si', 'Слайд 4 из 18'],
  siteAiSlidesHowTitle: [
    'How to make a presentation with AI',
    'AI bilan taqdimot qanday tayyorlanadi',
    'Как сделать презентацию с ИИ',
  ],
  siteAiSlidesStep1Title: ['Give the topic', 'Mavzuni yozing', 'Напишите тему'],
  siteAiSlidesStep1Text: [
    'Say what the talk is about, who will watch it and how many slides you need.',
    'Taqdimot nima haqida, kim ko‘radi va nechta slayd kerakligini yozing.',
    'Расскажите, о чём выступление, кто будет слушать и сколько нужно слайдов.',
  ],
  siteAiSlidesStep2Title: ['Pick a design', 'Dizaynni tanlang', 'Выберите дизайн'],
  siteAiSlidesStep2Text: [
    'Choose from 110 designs: colours, fonts and slide layouts that fit together.',
    '110 ta dizayndan birini tanlang — ranglar, shriftlar va slaydlar ko‘rinishi bir-biriga mos.',
    'Выберите из 110 дизайнов: цвета, шрифты и раскладки слайдов, подобранные друг к другу.',
  ],
  siteAiSlidesStep3Title: ['Edit and present', 'Tahrirlang va namoyish qiling', 'Правьте и выступайте'],
  siteAiSlidesStep3Text: [
    'Change slides in the deck editor, ask for an AI edit, or download the .pptx and open it in PowerPoint.',
    'Slaydlarni slayd muharririda o‘zgartiring, AI tahrir so‘rang yoki .pptx faylni yuklab olib, PowerPointda oching.',
    'Меняйте слайды в редакторе, просите правки с ИИ или скачайте .pptx и откройте его в PowerPoint.',
  ],
  siteAiSlidesDesignsTitle: [
    '110 designs to choose from',
    'Tanlash uchun 110 ta dizayn',
    '110 дизайнов на выбор',
  ],
  siteAiSlidesDesignsIntro: [
    'A few of them below. Each design sets the colours, fonts and the way content sits on the slide.',
    'Quyida ulardan bir nechtasi. Har bir dizayn ranglar, shriftlar va slayddagi joylashuvni belgilaydi.',
    'Ниже несколько из них. Дизайн задаёт цвета, шрифты и то, как содержимое расположено на слайде.',
  ],
  siteAiSlidesDesignsAll: [
    'See all 110 in the app',
    'Barcha 110 tasini ilovada ko‘rish',
    'Все 110 — в приложении',
  ],
  siteAiSlidesEditableTitle: [
    'A real PowerPoint file, not pictures',
    'Rasm emas, haqiqiy PowerPoint fayl',
    'Настоящий файл PowerPoint, а не картинки',
  ],
  siteAiSlidesEditableBody: [
    'Text stays text and every slide can be changed. Fix a word in the deck editor on the web, ask for an AI edit, or finish it in PowerPoint.',
    'Matn matnligicha qoladi va har bir slaydni o‘zgartirish mumkin. So‘zni saytdagi slayd muharririda tuzating, AI tahrir so‘rang yoki PowerPointda yakunlang.',
    'Текст остаётся текстом, каждый слайд можно изменить. Поправьте слово в редакторе слайдов на сайте, попросите правку с ИИ или доделайте в PowerPoint.',
  ],
  siteAiSlidesPillFile: ['presentation.pptx', 'taqdimot.pptx', 'prezentaciya.pptx'],
  siteAiSlidesPillEdit: [
    'Edit text and layout',
    'Matn va joylashuvni tahrirlash',
    'Правка текста и раскладки',
  ],
  siteAiSlidesPillAi: ['“Shorten slide 6”', '«6-slaydni qisqartiring»', '«Сократи 6-й слайд»'],
  siteAiSlidesLimitsTitle: [
    'How many presentations a week',
    'Haftasiga nechta taqdimot',
    'Сколько презентаций в неделю',
  ],
  siteAiSlidesFaqTitle: [
    'Questions about AI presentations',
    'AI taqdimotlar haqida savollar',
    'Вопросы о презентациях с ИИ',
  ],

  // ── AI CV (/{locale}/ai/cv) — H1 from meta.json ──
  siteAiCvHeroTitle: [
    'AI CV builder',
    'Sunʼiy intellekt bilan rezyume (CV) yaratish',
    'Конструктор резюме с ИИ',
  ],
  siteAiCvHeroLead: [
    'Start from a message about yourself, a LinkedIn PDF or screenshots, or your old CV. Pick one of 50 templates and get a CV of one or two pages.',
    'O‘zingiz haqingizda yozgan xabar, LinkedIn profilining PDF yoki skrinshotlari yoxud eski rezyumengizdan boshlang. 50 ta shablondan birini tanlang va 1–2 sahifalik rezyume oling.',
    'Начните с сообщения о себе, PDF или скриншотов из LinkedIn либо старого резюме. Выберите один из 50 шаблонов и получите резюме на одну-две страницы.',
  ],
  siteAiCvHeroCta: ['Build a CV', 'Rezyume tayyorlash', 'Создать резюме'],
  siteAiCvHeroChip1: ['50 templates', '50 ta shablon', '50 шаблонов'],
  siteAiCvHeroChip2: ['3 ways to start', 'Boshlashning 3 usuli', '3 способа начать'],
  siteAiCvHeroChip3: ['uz · ru · en', 'uz · ru · en', 'uz · ru · en'],
  siteAiCvModesTitle: [
    'Start from what you already have',
    'Qo‘lingizda bor narsadan boshlang',
    'Начните с того, что уже есть',
  ],
  siteAiCvModeMessageTitle: ['From a message', 'Xabardan', 'Из сообщения'],
  siteAiCvModeMessageText: [
    'Write a few lines about your work, studies and skills. Plain words are enough.',
    'Ishingiz, o‘qishingiz va ko‘nikmalaringiz haqida bir necha qator yozing. Oddiy so‘zlar yetarli.',
    'Напишите пару строк о работе, учёбе и навыках. Простыми словами — этого достаточно.',
  ],
  siteAiCvModeLinkedinTitle: ['From LinkedIn', 'LinkedIndan', 'Из LinkedIn'],
  siteAiCvModeLinkedinText: [
    'Upload your profile saved as PDF, or screenshots of it. A link on its own is not enough.',
    'PDF qilib saqlangan profilingizni yoki uning skrinshotlarini yuklang. Profil havolasining o‘zi yetmaydi.',
    'Загрузите профиль, сохранённый в PDF, или его скриншоты. Одной ссылки недостаточно.',
  ],
  siteAiCvModeOldTitle: ['From your old CV', 'Eski rezyumedan', 'Из старого резюме'],
  siteAiCvModeOldText: [
    'Upload the CV you have and get it rewritten in a new template.',
    'Hozirgi rezyumengizni yuklang — u yangi shablonda qayta yozib beriladi.',
    'Загрузите своё резюме и получите его переписанным в новом шаблоне.',
  ],
  siteAiCvTemplatesTitle: ['50 templates', '50 ta shablon', '50 шаблонов'],
  siteAiCvTemplatesIntro: [
    'Calm layouts for most jobs, from a first CV to a senior role. A few of them below.',
    'Ortiqcha bezaksiz, ko‘p kasblarga mos shablonlar: birinchi rezyumedan tortib rahbarlik lavozimigacha. Quyida bir nechtasi.',
    'Спокойные шаблоны для большинства профессий — от первого резюме до руководящей должности. Ниже несколько из них.',
  ],
  siteAiCvTemplatesAll: [
    'See all 50 in the app',
    'Barcha 50 tasini ilovada ko‘rish',
    'Все 50 — в приложении',
  ],
  siteAiCvHowTitle: [
    'How to make a CV with AI',
    'AI bilan rezyume qanday tayyorlanadi',
    'Как сделать резюме с ИИ',
  ],
  siteAiCvStep1Title: ['Choose how to start', 'Boshlash usulini tanlang', 'Выберите, с чего начать'],
  siteAiCvStep1Text: [
    'A message, your LinkedIn PDF or screenshots, or an old CV.',
    'Xabar, LinkedIn profilining PDF yoki skrinshotlari yoxud eski rezyume.',
    'Сообщение, PDF или скриншоты из LinkedIn либо старое резюме.',
  ],
  siteAiCvStep2Title: ['Pick a template', 'Shablonni tanlang', 'Выберите шаблон'],
  siteAiCvStep2Text: [
    'Choose a look from the 50 templates and the language of the CV.',
    '50 ta shablondan birini va rezyume tilini tanlang.',
    'Выберите оформление из 50 шаблонов и язык резюме.',
  ],
  siteAiCvStep3Title: ['Fill the gaps, download', 'To‘ldiring va yuklab oling', 'Дополните и скачайте'],
  siteAiCvStep3Text: [
    'If your name, a contact or your experience is missing, you are asked for it before the CV is made.',
    'Ismingiz, aloqa maʼlumotlaringiz yoki ish tajribangiz ko‘rsatilmagan bo‘lsa, rezyume tayyorlanishidan oldin so‘raymiz.',
    'Если не хватает имени, контакта или опыта, вас попросят указать их до создания резюме.',
  ],
  siteAiCvLanguagesIntro: [
    'Apply in the language the employer reads. The CV can be written in any of the three.',
    'Rezyumeni ish beruvchi tushunadigan tilda yuboring — uni uchta tilning istalganida tayyorlash mumkin.',
    'Отправляйте резюме на языке работодателя: его можно написать на любом из трёх.',
  ],
  siteAiCvPrivacyTitle: [
    'A CV holds personal data',
    'Rezyumeda shaxsiy maʼlumotlar bor',
    'В резюме есть личные данные',
  ],
  siteAiCvPrivacyNote: [
    'Your request, what was read from your files and the CV’s text stay in your account so you can ask for changes later; a copy is kept 30 days for quality review. Uploaded files and results are deleted after 24 hours, except the photo on the CV. Include only what you want an employer to see.',
    'So‘rovingiz, fayllaringizdan o‘qilgan maʼlumotlar va rezyume matni keyin o‘zgartirish so‘rashingiz uchun hisobingizda saqlanadi; ularning nusxasi sifatni tekshirish uchun 30 kun saqlanadi. Yuklangan fayllar va natijalar 24 soatdan keyin o‘chiriladi, rezyumedagi surat bundan mustasno. Rezyumega faqat ish beruvchi ko‘rishi kerak bo‘lgan maʼlumotni yozing.',
    'Запрос, то, что прочитано из ваших файлов, и текст резюме хранятся в вашем аккаунте, чтобы вы могли позже попросить изменения; копия хранится 30 дней для проверки качества. Загруженные файлы и результаты удаляются через 24 часа, кроме фото в резюме. Указывайте только то, что должен видеть работодатель.',
  ],
  siteAiCvFaqTitle: ['Questions about the AI CV', 'AI rezyume haqida savollar', 'Вопросы о резюме с ИИ'],

  // ── Prompt guide (/{locale}/guide) keeps GuideView; only the site wrapper strings ──
  siteGuideTitle: [
    'How to write a good AI request',
    'Yaxshi natija uchun so‘rovni qanday yozish kerak',
    'Как писать запросы для документов и презентаций',
  ],
  siteGuideCtaTitle: ['Ready to try it?', 'Sinab ko‘rasizmi?', 'Готовы попробовать?'],
  siteGuideCtaDocs: ['Create a document', 'Hujjat yaratish', 'Создать документ'],
  siteGuideCtaSlides: ['Create a presentation', 'Taqdimot yaratish', 'Создать презентацию'],

  // ── Pricing (/{locale}/pricing) — design/pages/pricing.md; H1 from meta.json with {brand} ──
  sitePricingTitle: ['{brand} plans and prices', '{brand} tariflari va narxlari', 'Тарифы {brand}'],
  sitePricingLead: [
    'Every feature is on every plan; only the weekly limits differ. Paid plans are priced in so‘m for 30 days and never renew on their own.',
    'Barcha vositalar va imkoniyatlar har bir tarifda bor — faqat haftalik limitlar farq qiladi. Pullik tariflar narxi 30 kun uchun so‘mda ko‘rsatilgan, tarif o‘z-o‘zidan uzaytirilmaydi.',
    'Все функции есть на каждом тарифе, различаются только недельные лимиты. Цены платных тарифов указаны в сумах за 30 дней, сами они не продлеваются.',
  ],
  sitePricingVatNote: [
    'Prices are final. VAT is not charged.',
    'Narxlar yakuniy. QQS undirilmaydi.',
    'Цены окончательные. НДС не взимается.',
  ],
  sitePricingTableTitle: ['Compare the limits', 'Limitlarni solishtiring', 'Сравните лимиты'],
  sitePricingTableCaption: [
    'Weekly limits reset every Monday at 00:00 Tashkent time. Everything else is the same on every plan.',
    'Haftalik limitlar har dushanba Toshkent vaqti bilan soat 00:00da yangilanadi. Qolgan hamma narsa barcha tariflarda bir xil.',
    'Недельные лимиты обновляются каждый понедельник в 00:00 по Ташкенту. Всё остальное на всех тарифах одинаково.',
  ],
  sitePricingRowAiDocs: ['AI documents a week', 'Haftasiga AI hujjat', 'Документы с ИИ в неделю'],
  sitePricingRowFileTasks: ['File tasks a week', 'Haftasiga fayl amali', 'Задачи с файлами в неделю'],
  sitePricingRowEdits: ['AI edits per file', 'Har bir faylga AI tahrir', 'Правки с ИИ на файл'],
  sitePricingRowChannel: ['Telegram channels', 'Telegram kanallari', 'Telegram-каналы'],
  sitePricingRowWeb: ['Files on the website', 'Saytdagi fayllar', 'Файлы на сайте'],
  sitePricingRowBot: ['Files in the bot', 'Botdagi fayllar', 'Файлы в боте'],
  sitePricingRowTools: ['Tools and features', 'Vositalar va imkoniyatlar', 'Инструменты и функции'],
  sitePricingCellUnlimited: ['Unlimited', 'Cheksiz', 'Без лимита'],
  sitePricingCellJoin: ['Join to use', 'Obuna bo‘lish kerak', 'Нужна подписка'],
  sitePricingCellNoJoin: ['Not needed', 'Shart emas', 'Не нужна'],
  sitePricingCellWeb: ['200 MB, 1,000 pages', '200 MB, 1 000 sahifa', '200 МБ, 1000 страниц'],
  sitePricingCellBot: ['20 MB per file', 'Har bir fayl 20 MBgacha', '20 МБ на файл'],
  sitePricingCellAll: ['All of them', 'Hammasi', 'Все'],
  sitePricingPayTitle: ['How to pay', 'Qanday to‘lash mumkin', 'Как оплатить'],
  sitePricingPayStep1Title: ['Choose a plan', 'Tarifni tanlang', 'Выберите тариф'],
  sitePricingPayStep1Text: [
    'Open Plan and billing in the app and pick Plus or Premium.',
    'Ilovada «Tarif va to‘lov» bo‘limini oching va Plus yoki Premiumni tanlang.',
    'Откройте в приложении раздел «Тариф и оплата» и выберите Plus или Premium.',
  ],
  sitePricingPayStep2Title: ['Transfer by card', 'Kartadan pul o‘tkazing', 'Переведите с карты'],
  sitePricingPayStep2Text: [
    'Send the amount shown from your bank app. Uzcard, Humo, Visa and Mastercard work.',
    'Ko‘rsatilgan summani bank ilovangizdan o‘tkazing. Uzcard, Humo, Visa va Mastercard kartalaridan o‘tkazsa bo‘ladi.',
    'Переведите указанную сумму из банковского приложения. Подойдут Uzcard, Humo, Visa и Mastercard.',
  ],
  sitePricingPayStep3Title: ['Upload the receipt', 'Chekni yuklang', 'Загрузите квитанцию'],
  sitePricingPayStep3Text: [
    'Add a screenshot or file of the transfer receipt in the app.',
    'O‘tkazma chekining skrinshoti yoki faylini ilovaga qo‘shing.',
    'Добавьте в приложении скриншот или файл квитанции о переводе.',
  ],
  sitePricingPayStep4Title: ['We check and switch on', 'Tekshiramiz, tarif yoqiladi', 'Проверяем и включаем'],
  sitePricingPayStep4Text: [
    'Our staff check the receipt. The 30 days start when the plan is switched on.',
    'Xodimlarimiz chekni tekshiradi. 30 kun tarif yoqilgan paytdan boshlab hisoblanadi.',
    'Сотрудники проверяют квитанцию. 30 дней отсчитываются с момента включения тарифа.',
  ],
  sitePricingCardsLabel: ['Cards we accept', 'Qabul qilinadigan kartalar', 'Принимаем карты'],
  // Once automatic payment through inPAY is on (the plans' `checkout.automatic`): three steps instead of four.
  sitePricingAutoStep2Title: [
    'Pay on inPAY’s page',
    'inPAY sahifasida to‘lang',
    'Оплатите на странице inPAY',
  ],
  sitePricingAutoStep2Text: [
    'Press Pay and you go to the page of inPAY, a payment service. Pay there with Click, Payme, Uzcard or Humo.',
    '«To‘lash» tugmasini bosing — inPAY to‘lov xizmati sahifasi ochiladi. U yerda Click, Payme, Uzcard yoki Humo orqali to‘lang.',
    'Нажмите «Оплатить» — откроется страница платёжного сервиса inPAY. Оплатите там через Click, Payme, Uzcard или Humo.',
  ],
  sitePricingAutoStep3Title: [
    'The plan switches on by itself',
    'Tarif o‘zi yoqiladi',
    'Тариф включается сам',
  ],
  sitePricingAutoStep3Text: [
    'Usually within a minute of the payment. The 30 days start then, and nothing renews by itself.',
    'Odatda to‘lovdan keyin bir daqiqa ichida. 30 kun shu paytdan boshlab hisoblanadi, tarif o‘z-o‘zidan uzaytirilmaydi.',
    'Обычно в течение минуты после оплаты. С этого момента отсчитываются 30 дней, ничего не продлевается само.',
  ],
  sitePricingAutoCardNote: [
    'You can also pay by card transfer: send the amount from your bank app and upload the receipt in the app. Our staff check it and switch the plan on.',
    'Kartadan pul o‘tkazib ham to‘lash mumkin: summani bank ilovangizdan o‘tkazing va chekni ilovaga yuklang. Xodimlarimiz tekshirib, tarifni yoqadi.',
    'Можно оплатить и переводом с карты: переведите сумму из банковского приложения и загрузите квитанцию в приложении. Сотрудники проверят её и включат тариф.',
  ],
  sitePayWaysLabel: ['Ways to pay', 'To‘lov usullari', 'Способы оплаты'],
  sitePricingInviteLabel: ['Invite friends', 'Do‘stlarni taklif qilish', 'Пригласите друзей'],
  sitePricingInviteValue: [
    '5 friends = 1 month of Plus',
    '5 do‘st = 1 oylik Plus tarifi',
    '5 друзей = месяц Plus',
  ],
  sitePricingInviteNote: [
    'Every five friends who sign up with your link and finish a first task earn you Plus, one month more each time.',
    'Havolangiz orqali ro‘yxatdan o‘tib, birinchi amalini bajargan har 5 ta do‘st uchun Plus tarifini olasiz — har safar bir oy ko‘proq.',
    'За каждых пятерых друзей, которые зарегистрировались по вашей ссылке и выполнили первую задачу, вы получаете Plus — каждый раз на месяц больше.',
  ],
  sitePricingRenewLabel: ['Renewal', 'Uzaytirish', 'Продление'],
  sitePricingRenewValue: ['Never automatic', 'Avtomatik uzaytirilmaydi', 'Никогда не автоматически'],
  sitePricingRenewNote: [
    'Nothing is charged after the 30 days. To continue, pay again for the next period.',
    '30 kundan keyin hech qanday pul yechilmaydi. Davom ettirmoqchi bo‘lsangiz, keyingi muddat uchun qayta to‘lang.',
    'После 30 дней ничего не списывается. Чтобы продолжить, оплатите следующий период.',
  ],
  sitePricingRefundLabel: ['Refunds', 'Pulni qaytarish', 'Возврат'],
  sitePricingRefundValue: [
    'Within 3 days of activation',
    'Tarif yoqilgandan keyin 3 kun ichida',
    'В течение 3 дней после включения',
  ],
  sitePricingRefundNote: [
    'Full refund within 3 days if you haven’t run a task on the paid plan. See the refund policy and the public offer.',
    'Pullik tarifda hali birorta amal bajarmagan bo‘lsangiz, 3 kun ichida pul to‘liq qaytariladi. Batafsil: pulni qaytarish qoidalari va ommaviy ofertada.',
    'Полный возврат, если вы обратились в течение 3 дней и не запускали задач на платном тарифе. Подробнее — в политике возврата и публичной оферте.',
  ],
  sitePricingFaqTitle: [
    'Questions about plans and payment',
    'Tariflar va to‘lov haqida savollar',
    'Вопросы о тарифах и оплате',
  ],

  // ── Telegram (/{locale}/telegram) — design/pages/telegram.md; H1 from meta.json ──
  siteTgHeroTitle: ['PDF bot in Telegram', 'Telegramdagi PDF bot', 'PDF-бот в Telegram'],
  siteTgHeroLead: [
    'Send a file or a request to the bot and get the result in the same chat. File tools, AI documents and the PDF editor, with your website account.',
    'Botga fayl yoki so‘rov yuboring va natijani o‘sha chatda oling. Fayl vositalari, AI hujjatlar va PDF muharriri — saytdagi hisobingiz bilan.',
    'Отправьте боту файл или запрос и получите результат в том же чате. Инструменты для файлов, документы с ИИ и редактор PDF — с тем же аккаунтом, что на сайте.',
  ],
  siteTgHeroCta: ['Open {{bot.username}}', '{{bot.username}}ni ochish', 'Открыть {{bot.username}}'],
  siteTgQrCaption: [
    'Scan with your phone camera',
    'Telefon kamerasi bilan skanerlang',
    'Наведите камеру телефона',
  ],
  // Chat vignette: decorative, written as the bot speaks.
  siteTgChatReady: [
    'Your document is ready: report.pdf',
    'Hujjatingiz tayyor: hisobot.pdf',
    'Ваш документ готов: otchet.pdf',
  ],
  siteTgChatFile: ['report.pdf', 'hisobot.pdf', 'otchet.pdf'],
  siteTgChatButtonEdit: ['Edit', 'Tahrirlash', 'Изменить'],
  siteTgChatButtonNew: ['New task', 'Yangi amal', 'Новая задача'],
  siteTgWhatTitle: ['What the bot can do', 'Bot nimalar qila oladi', 'Что умеет бот'],
  siteTgColToolsTitle: ['File tools', 'Fayl vositalari', 'Инструменты для файлов'],
  siteTgColAiTitle: ['AI services', 'AI xizmatlari', 'Сервисы с ИИ'],
  siteTgColAiDocs: ['Documents on any topic', 'Istalgan mavzuda hujjat', 'Документы на любую тему'],
  siteTgColAiSlides: ['PowerPoint presentations', 'PowerPoint taqdimotlar', 'Презентации PowerPoint'],
  siteTgColAiCv: ['CVs from 50 templates', '50 ta shablonda rezyume', 'Резюме по 50 шаблонам'],
  siteTgColEditorTitle: ['PDF editor', 'PDF muharriri', 'Редактор PDF'],
  siteTgColEditorItem1: [
    'Opens as a Mini App',
    'Mini-ilovada ochiladi',
    'Открывается как мини-приложение',
  ],
  siteTgColEditorItem2: ['Text, forms, signature image', 'Matn, forma, imzo rasmi', 'Текст, формы, подпись'],
  siteTgColEditorItem3: [
    'No need to leave Telegram',
    'Telegramdan chiqish shart emas',
    'Не выходя из Telegram',
  ],
  siteTgLimitsTitle: ['Bot or website?', 'Botmi yoki saytmi?', 'Бот или сайт?'],
  siteTgLimitsIntro: [
    'Telegram lets bots take files up to 20 MB. For bigger files and a few tools, use the website with the same account.',
    'Telegram botlarga faqat 20 MBgacha fayl qabul qilish imkonini beradi. Kattaroq fayllar va ayrim vositalar uchun saytdan o‘sha hisob bilan foydalaning.',
    'Telegram позволяет ботам принимать файлы до 20 МБ. Для файлов побольше и нескольких инструментов используйте сайт с тем же аккаунтом.',
  ],
  siteTgWebOnlyTitle: [
    'Tools on the website only',
    'Faqat saytdagi vositalar',
    'Инструменты только на сайте',
  ],
  siteTgAccountTitle: [
    'One account in both places',
    'Ikkala joyda bitta hisob',
    'Один аккаунт в обоих местах',
  ],
  siteTgAccountBody: [
    'Your plan, weekly limits and results are shared. To open the website, sign in with Telegram and you land in the same account.',
    'Tarif, haftalik limitlar va natijalar umumiy. Saytga Telegram orqali kirsangiz, o‘sha hisobingiz ochiladi.',
    'Тариф, недельные лимиты и результаты общие. Войдите на сайт через Telegram — и окажетесь в том же аккаунте.',
  ],
  siteTgChannelTitle: ['About our channels', 'Kanallarimiz haqida', 'О наших каналах'],
  siteTgChannelNote: [
    'On Free and Plus you join our Telegram channels before starting a task; the bot shows which ones. Premium doesn’t ask for it.',
    'Free va Plus tariflarida amalni boshlashdan oldin Telegram kanallarimizga obuna bo‘lish kerak — qaysi kanallar ekanini bot ko‘rsatadi. Premiumda bu talab yo‘q.',
    'На Free и Plus перед запуском задачи нужно подписаться на наши Telegram-каналы — бот покажет, на какие. На Premium этого не требуется.',
  ],
  siteTgChannelButton: ['Open the channel', 'Kanalni ochish', 'Открыть канал'],
  siteTgFaqTitle: ['Questions about the bot', 'Bot haqida savollar', 'Вопросы о боте'],

  // ── Invite (/{locale}/invite) — rules from apps/commerce/referrals.py; H1 from meta.json with {brand} ──
  siteInviteTitle: [
    'Invite friends to {brand}',
    'Do‘stlarni taklif qilish dasturi',
    'Приглашайте друзей в {brand}',
  ],
  siteInviteLead: [
    'Share your link. Every five friends who join and finish a first task earn you Plus: one month, then two, then three, and so on.',
    'Havolangizni ulashing. Qo‘shilib, birinchi amalini bajargan har 5 ta do‘st uchun Plus tarifini olasiz: avval 1 oy, keyin 2 oy, keyin 3 oy va hokazo.',
    'Делитесь ссылкой. За каждых пятерых друзей, которые присоединились и выполнили первую задачу, вы получаете Plus: сначала на месяц, потом на два, на три и так далее.',
  ],
  siteInviteLadderLabel: [
    'Rewards for invited friends',
    'Taklif qilingan do‘stlar uchun mukofotlar',
    'Награды за приглашённых друзей',
  ],
  siteInviteStep1Count: ['5 friends', '5 do‘st', '5 друзей'],
  siteInviteStep1Reward: ['1 month of Plus', '1 oylik Plus tarifi', 'Plus на 1 месяц'],
  siteInviteStep2Count: ['10 friends', '10 do‘st', '10 друзей'],
  siteInviteStep2Reward: ['+2 months of Plus', '+2 oylik Plus tarifi', '+2 месяца Plus'],
  siteInviteStep3Count: ['15 friends', '15 do‘st', '15 друзей'],
  siteInviteStep3Reward: ['+3 months of Plus', '+3 oylik Plus tarifi', '+3 месяца Plus'],
  siteInviteStep4Count: ['20 friends', '20 do‘st', '20 друзей'],
  siteInviteStep4Reward: ['+4 months of Plus', '+4 oylik Plus tarifi', '+4 месяца Plus'],
  siteInviteStepMore: ['and so on', 'va hokazo', 'и так далее'],
  siteInviteCapNote: [
    'At most 5 friends count in a calendar month, Tashkent time. The rest wait for the next month.',
    'Bir kalendar oyida (Toshkent vaqti bilan) ko‘pi bilan 5 ta do‘st hisobga olinadi. Qolganlari keyingi oyga o‘tadi.',
    'В календарный месяц (по Ташкенту) засчитываются не больше 5 друзей. Остальные переходят на следующий месяц.',
  ],
  siteInviteNotMoney: [
    'A reward is a Plus period, not money. A month here is 30 days, as when you pay.',
    'Mukofot pul emas, Plus tarifidan foydalanish muddati. Bir oy — to‘lovdagidek 30 kun.',
    'Награда — это период тарифа Plus, а не деньги. Месяц здесь — 30 дней, как при оплате.',
  ],
  siteInviteStepsTitle: ['How to invite', 'Qanday taklif qilish mumkin', 'Как пригласить'],
  siteInviteHowStep1Title: [
    'Open Invite friends',
    '«Do‘stlarni taklif qilish» bo‘limini oching',
    'Откройте «Пригласить друзей»',
  ],
  siteInviteHowStep1Text: [
    'The section is in the app menu, and the bot has it in its main menu.',
    'Bu bo‘lim ilova menyusida, botda esa asosiy menyuda bor.',
    'Раздел есть в меню приложения, а в боте — в главном меню.',
  ],
  siteInviteHowStep2Title: ['Share your link', 'Havolani ulashing', 'Поделитесь ссылкой'],
  siteInviteHowStep2Text: [
    'Send it to friends in a chat, a group or wherever you talk.',
    'Havolani do‘stlaringizga chatda, guruhda yoki odatda yozishadigan joyingizda yuboring.',
    'Отправьте её друзьям в чат, группу или куда удобно.',
  ],
  siteInviteHowStep3Title: ['Friends finish a task', 'Do‘stlar amal bajaradi', 'Друзья выполняют задачу'],
  siteInviteHowStep3Text: [
    'A friend counts once they open your link as a new user and finish their first task.',
    'Do‘stingiz havolangizni yangi foydalanuvchi sifatida ochib, birinchi amalini bajarsa, hisobga olinadi.',
    'Друг засчитывается, когда откроет вашу ссылку как новый пользователь и выполнит первую задачу.',
  ],
  siteInviteCta: ['Get my invite link', 'Taklif havolamni olish', 'Получить ссылку'],
  siteInviteCtaTelegram: ['Open in Telegram', 'Telegramda ochish', 'Открыть в Telegram'],
  siteInviteFaqTitle: ['Questions about invitations', 'Takliflar haqida savollar', 'Вопросы о приглашениях'],

  // ── Help (/{locale}/help) — design/pages/help.md; H1 from meta.json ──
  siteHelpTitle: ['How can we help?', 'Qanday yordam bera olamiz?', 'Чем мы можем помочь?'],
  siteHelpLead: [
    'Answers about files, plans, AI and Telegram. If yours isn’t here, write to us.',
    'Fayllar, tariflar, AI va Telegram haqida javoblar. Savolingiz bu yerda bo‘lmasa, bizga yozing.',
    'Ответы о файлах, тарифах, ИИ и Telegram. Если вашего вопроса нет, напишите нам.',
  ],
  siteHelpSearch: ['Search questions', 'Savol qidirish', 'Поиск по вопросам'],
  siteHelpResultCount: ['Answers found: {count}', 'Topilgan javoblar: {count}', 'Найдено ответов: {count}'],
  siteHelpEmpty: [
    'No answers for “{query}”. Ask support in Telegram.',
    '«{query}» bo‘yicha javob topilmadi. Telegram orqali yordam xizmatiga yozing.',
    'По запросу «{query}» ответов нет. Напишите в поддержку в Telegram.',
  ],
  siteHelpTopicCount_one: ['{count} question', '{count} ta savol', '{count} вопрос'],
  siteHelpTopicCount_few: ['{count} questions', '{count} ta savol', '{count} вопроса'],
  siteHelpTopicCount_many: ['{count} questions', '{count} ta savol', '{count} вопросов'],
  siteHelpTopicCount_other: ['{count} questions', '{count} ta savol', '{count} вопроса'],
  siteHelpTopicAccount: ['Account and sign-in', 'Hisob va kirish', 'Аккаунт и вход'],
  siteHelpTopicFiles: ['Files and privacy', 'Fayllar va maxfiylik', 'Файлы и конфиденциальность'],
  siteHelpTopicTools: ['File tools and limits', 'Fayl vositalari va limitlar', 'Инструменты и ограничения'],
  siteHelpTopicEditor: ['PDF editor', 'PDF muharriri', 'Редактор PDF'],
  siteHelpTopicAi: ['AI services', 'AI xizmatlari', 'Сервисы с ИИ'],
  siteHelpTopicPlans: ['Plans and payment', 'Tariflar va to‘lov', 'Тарифы и оплата'],
  siteHelpTopicInvite: ['Invite rewards', 'Taklif mukofotlari', 'Награды за приглашения'],
  siteHelpTopicTelegram: ['Telegram bot', 'Telegram bot', 'Telegram-бот'],
  siteHelpContactTitle: ['Still need help?', 'Javob topmadingizmi?', 'Нужна помощь?'],
  siteHelpContactLine: [
    'A person reads every message and answers.',
    'Har bir xabarni xodimimiz o‘qib, javob beradi.',
    'Каждое сообщение читает и отвечает человек.',
  ],
  siteHelpHours: [
    'Working hours: {{support.hours}}',
    'Ish vaqti: {{support.hours}}',
    'Часы работы: {{support.hours}}',
  ],

  // Contact tiles (help, about): label + hint.
  siteContactTelegram: ['Telegram support', 'Telegramda yordam', 'Поддержка в Telegram'],
  siteContactTelegramHint: [
    'The quickest way to reach us',
    'Biz bilan bog‘lanishning eng tez yo‘li',
    'Самый быстрый способ связи',
  ],
  siteContactEmail: ['Email', 'Elektron pochta', 'Эл. почта'],
  siteContactEmailHint: [
    'For documents and formal requests',
    'Hujjatlar va rasmiy murojaatlar uchun',
    'Для документов и официальных запросов',
  ],
  siteContactPhone: ['Phone', 'Telefon', 'Телефон'],
  siteContactPhoneHint: ['During working hours', 'Ish vaqtida', 'В рабочее время'],
  siteContactInApp: ['Support in the app', 'Ilovada yordam', 'Поддержка в приложении'],
  siteContactInAppHint: ['After you sign in', 'Kirganingizdan keyin', 'После входа в аккаунт'],

  // ── About (/{locale}/about) — design/pages/about.md; H1 from meta.json with {brand} ──
  siteAboutTitle: ['About {brand}', '{brand} haqida', 'О {brand}'],
  siteAboutBody: [
    '{brand} (formerly {formerBrand}) is a service for working with PDF files and for creating documents, presentations and CVs with AI, on the web and in Telegram. It is operated by ARCANIUM TECHNOLOGIES LLC, Tashkent, Uzbekistan.',
    '{brand} (avvalgi nomi {formerBrand}) — PDF fayllar bilan ishlash hamda sunʼiy intellekt yordamida hujjat, taqdimot va rezyume tayyorlash xizmati. U saytda va Telegramda ishlaydi. Xizmatni «ARCANIUM TECHNOLOGIES» MCHJ (Toshkent, O‘zbekiston) yuritadi.',
    '{brand} (раньше {formerBrand}) — сервис для работы с PDF и создания документов, презентаций и резюме с помощью ИИ, на сайте и в Telegram. Оператор сервиса — ООО «ARCANIUM TECHNOLOGIES», Ташкент.',
  ],
  siteAboutRequisitesTitle: ['Company details', 'Rekvizitlar', 'Реквизиты'],
  siteAboutLegalName: ['Legal name', 'Yuridik nomi', 'Наименование'],
  siteAboutStir: ['TIN (STIR)', 'STIR', 'ИНН (STIR)'],
  siteAboutAddress: ['Legal address', 'Yuridik manzil', 'Юридический адрес'],
  siteAboutDirector: ['Director', 'Direktor', 'Директор'],
  siteAboutBank: ['Bank details', 'Bank rekvizitlari', 'Банковские реквизиты'],
  siteAboutVat: ['VAT', 'QQS', 'НДС'],
  siteAboutVatValue: ['Not a VAT payer', 'QQS to‘lovchisi emas', 'Не является плательщиком НДС'],
  siteAboutCopy: ['Copy', 'Nusxalash', 'Копировать'],
  siteAboutCopied: ['Copied', 'Nusxalandi', 'Скопировано'],
  siteAboutContactsTitle: ['Contacts', 'Aloqa', 'Контакты'],
  siteAboutLegalTitle: ['Documents', 'Hujjatlar', 'Документы'],
  siteAboutLegalOfferLine: [
    'The contract for using {brand}, on any plan',
    'Barcha tariflarda {brand}dan foydalanish shartnomasi',
    'Договор об использовании {brand}',
  ],
  siteAboutLegalPrivacyLine: [
    'What data we process and for how long',
    'Qanday maʼlumotlarni qayta ishlaymiz va qancha saqlaymiz',
    'Какие данные мы обрабатываем и сколько храним',
  ],
  siteAboutLegalRefundsLine: [
    'When and how we return a payment',
    'To‘lov qachon va qanday qaytariladi',
    'Когда и как мы возвращаем оплату',
  ],

  // ── Legal pages chrome (design/pages/legal.md); document text lives in content/legal ──
  siteLegalOfferTitle: ['Public offer', 'Ommaviy oferta', 'Публичная оферта'],
  siteLegalPrivacyTitle: ['Privacy policy', 'Maxfiylik siyosati', 'Политика конфиденциальности'],
  siteLegalRefundsTitle: [
    'Refunds and cancellation',
    'To‘lovni qaytarish va bekor qilish',
    'Возврат средств и отмена',
  ],
  // Until the signed-off legal texts are published (step W5): the rules already in force, plainly.
  siteLegalPendingLead: [
    'The full text is being finalised with our lawyer and will be published here. Until then, these are the rules we already follow.',
    'Hujjatning to‘liq matnini yuristimiz bilan birga tayyorlayapmiz, u shu yerda eʼlon qilinadi. Hozircha amal qilayotgan qoidalarimiz quyida.',
    'Полный текст согласуется с юристом и будет опубликован здесь. А пока — правила, которым мы уже следуем.',
  ],
  siteLegalFilesTitle: ['Your files and data', 'Fayllaringiz va maʼlumotlaringiz', 'Ваши файлы и данные'],
  siteLegalPlansTitle: [
    'Plans, payment and refunds',
    'Tariflar, to‘lov va pulni qaytarish',
    'Тарифы, оплата и возврат',
  ],
  siteLegalQuestionsTitle: [
    'Questions about this page?',
    'Bu sahifa bo‘yicha savollar bormi?',
    'Вопросы по этой странице?',
  ],
  siteLegalQuestionsLine: [
    'Write to our support on Telegram, or see the company details and contacts.',
    'Telegram orqali yordam xizmatimizga yozing yoki kompaniya rekvizitlari va aloqa maʼlumotlarini ko‘ring.',
    'Напишите в поддержку в Telegram или посмотрите реквизиты и контакты компании.',
  ],
  siteLegalQuestionsSupport: ['Write to support', 'Yordam xizmatiga yozish', 'Написать в поддержку'],
  siteLegalMetaUzName: ['Uzbek title: {name}', 'Hujjat nomi: {name}', 'Название на узбекском: {name}'],
  siteLegalMetaVersion: ['Version {version}', '{version}-tahrir', 'Редакция {version}'],
  siteLegalMetaEffective: ['In force from {date}', '{date}dan kuchga kiradi', 'Действует с {date}'],
  siteLegalMetaUpdated: ['Updated {date}', 'Yangilangan: {date}', 'Обновлено: {date}'],
  siteLegalTranslationNote: [
    'This English text is a translation. The Uzbek text prevails.',
    'Ushbu hujjatning o‘zbek tilidagi matni asosiy hisoblanadi.',
    'Этот текст на русском языке — перевод. Преимущественную силу имеет текст на узбекском языке.',
  ],
  siteLegalReadUzbek: ['Read the Uzbek text', 'O‘zbekcha matn', 'Читать текст на узбекском'],
  siteLegalContents: ['Contents', 'Mundarija', 'Содержание'],
  siteLegalPrint: ['Print', 'Chop etish', 'Распечатать'],
  siteLegalDraftBanner: [
    'Draft — not yet in force',
    'Qoralama — hali kuchga kirmagan',
    'Черновик — ещё не вступил в силу',
  ],
  siteLegalBackToTop: ['Back to top', 'Yuqoriga', 'Наверх'],

  // ── merge-pdf ──
  siteToolMergePdfName: ['Merge PDF', 'PDF birlashtirish', 'Объединить PDF'],
  siteToolMergePdfLine: [
    'Combine several PDFs into one',
    'Bir nechta PDFni bitta faylga birlashtiring',
    'Несколько PDF в один файл',
  ],
  siteToolMergePdfDesc: [
    'Join 2 to 50 PDFs in the order you choose',
    '2 tadan 50 tagacha PDFni kerakli tartibda birlashtiring',
    'Соедините от 2 до 50 PDF в нужном порядке',
  ],
  siteToolMergePdfH1: [
    'Merge PDF files into one',
    'PDF fayllarni birlashtirish',
    'Объединить PDF-файлы в один',
  ],
  siteToolMergePdfLead: [
    'Put contracts, scans and chapters into a single PDF. Add the files, set their order and download one document that is easy to send.',
    'Shartnomalar, skanerlangan hujjatlar va boblarni bitta PDFga jamlang. Fayllarni qo‘shing, tartibini belgilang va yuborishga qulay bitta hujjatni yuklab oling.',
    'Соберите договоры, сканы и главы в один PDF. Добавьте файлы, расставьте их по порядку и скачайте один документ, который удобно отправить.',
  ],
  siteToolMergePdfChip1: ['2 to 50 PDFs per task', 'Bitta amalda 2–50 ta PDF', 'От 2 до 50 PDF за раз'],
  siteToolMergePdfChip2: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolMergePdfChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolMergePdfDropTitle: ['Add the PDFs to merge', 'Birlashtiriladigan PDF fayllar', 'PDF для объединения'],
  siteToolMergePdfDropButton: ['Choose PDF files', 'PDF fayllarni tanlash', 'Выбрать PDF-файлы'],
  siteToolMergePdfDropNote: [
    'Two or more PDFs. You sign in with Telegram, email or Google before the task runs.',
    'Kamida ikkita PDF. Amalni boshlashdan oldin Telegram, email yoki Google orqali kirasiz.',
    'Два PDF или больше. Перед запуском войдите через Telegram, почту или Google.',
  ],
  siteToolMergePdfHowToTitle: [
    'How to merge PDF files',
    'PDF fayllarni qanday birlashtirish mumkin',
    'Как объединить PDF-файлы',
  ],
  siteToolMergePdfStep1Title: ['Add your PDFs', 'PDF fayllarni qo‘shing', 'Добавьте PDF'],
  siteToolMergePdfStep1Text: [
    'Upload two or more files from your phone or computer.',
    'Telefon yoki kompyuterdan ikki va undan ortiq fayl yuklang.',
    'Загрузите два файла или больше с телефона или компьютера.',
  ],
  siteToolMergePdfStep2Title: ['Set the order', 'Tartibni belgilang', 'Задайте порядок'],
  siteToolMergePdfStep2Text: [
    'Move the files up or down. Pages follow the order you set.',
    'Fayllarni yuqoriga yoki pastga suring. Sahifalar shu tartibda joylashadi.',
    'Перемещайте файлы вверх и вниз — страницы встанут в этом порядке.',
  ],
  siteToolMergePdfStep3Title: ['Download one PDF', 'Bitta PDFni yuklab oling', 'Скачайте один PDF'],
  siteToolMergePdfStep3Text: [
    'Get a single file with every page, ready to send or print.',
    'Barcha sahifalar bitta faylda: yuborish yoki chop etishga tayyor.',
    'Все страницы в одном файле: можно отправить или распечатать.',
  ],
  siteToolMergePdfDetailsTitle: [
    'One file, pages in your order',
    'Bitta fayl, sahifalar siz xohlagan tartibda',
    'Один файл, страницы в вашем порядке',
  ],
  siteToolMergePdfDetailsBody: [
    'Every page of every file is copied into the new PDF as it is, file by file in the order you set. Your originals stay unchanged. A password-protected PDF has to be unlocked first.',
    'Har bir faylning barcha sahifalari yangi PDFga o‘zgarishsiz, siz belgilagan tartibda ko‘chiriladi. Asl fayllaringiz o‘zgarmaydi. Parol qo‘yilgan PDFdan avval parolni olib tashlash kerak.',
    'Все страницы каждого файла переносятся в новый PDF без изменений, в заданном вами порядке. Исходные файлы не меняются. PDF с паролем сначала нужно разблокировать.',
  ],
  siteToolMergePdfTip1: [
    'Need to move single pages after merging? Open the merged file in Reorder pages.',
    'Birlashtirgandan keyin ayrim sahifalarning joyini almashtirish kerakmi? Tayyor faylni «Sahifalar tartibini o‘zgartirish» vositasida oching.',
    'Нужно переставить отдельные страницы после объединения? Откройте готовый файл в инструменте «Поменять страницы местами».',
  ],
  siteToolMergePdfTip2: [
    'Have photos of paper documents? Turn them into a PDF with JPG to PDF first, then merge.',
    'Qog‘oz hujjatlarni suratga olganmisiz? Avval «Rasmni PDF qilish» bilan ulardan PDF qiling, keyin birlashtiring.',
    'Есть фото бумажных документов? Сначала сделайте из них PDF в инструменте «JPG в PDF», затем объединяйте.',
  ],
  siteToolMergePdfLimitNote: [
    'One merge is one file task, however many PDFs you add.',
    'Nechta PDF qo‘shsangiz ham, birlashtirish bitta fayl amali hisoblanadi.',
    'Одно объединение — одна задача, сколько бы PDF вы ни добавили.',
  ],

  // ── compress-pdf ──
  siteToolCompressPdfName: ['Compress PDF', 'PDF siqish', 'Сжать PDF'],
  siteToolCompressPdfLine: [
    'Make a PDF smaller to send',
    'Yuborish uchun PDFni kichraytiring',
    'Уменьшите PDF перед отправкой',
  ],
  siteToolCompressPdfDesc: [
    'Reduce file size without lowering quality',
    'Sifatni pasaytirmasdan fayl hajmini kamaytiring',
    'Уменьшите размер файла без потери качества',
  ],
  siteToolCompressPdfH1: ['Compress a PDF file', 'PDF hajmini kamaytirish', 'Сжать PDF-файл'],
  siteToolCompressPdfLead: [
    'Shrink a PDF for email, a portal upload or the Telegram bot’s 20 MB limit. Compression is lossless: text and images keep their quality.',
    'PDFni elektron pochtaga yuborish, portalga yuklash yoki Telegram botdagi 20 MB limitga sig‘dirish uchun siqing. Siqish sifatni buzmaydi: matn va rasmlar avvalgidek qoladi.',
    'Уменьшите PDF для почты, загрузки на портал или лимита Telegram-бота в 20 МБ. Сжатие без потерь: текст и изображения сохраняют качество.',
  ],
  siteToolCompressPdfChip1: ['Lossless compression', 'Sifat yo‘qolmaydi', 'Сжатие без потерь'],
  siteToolCompressPdfChip2: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolCompressPdfChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolCompressPdfDropTitle: ['Add the PDF to compress', 'Siqiladigan PDF', 'PDF для сжатия'],
  siteToolCompressPdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolCompressPdfDropNote: [
    'One PDF per task. Sign in with Telegram, email or Google to run it.',
    'Bir amalda bitta PDF. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF за задачу. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolCompressPdfHowToTitle: [
    'How to reduce PDF size',
    'PDF hajmini qanday kamaytirish mumkin',
    'Как уменьшить размер PDF',
  ],
  siteToolCompressPdfStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolCompressPdfStep1Text: [
    'Choose the file you need to make smaller.',
    'Hajmini kamaytirmoqchi bo‘lgan faylni tanlang.',
    'Выберите файл, который нужно уменьшить.',
  ],
  siteToolCompressPdfStep2Title: ['Let it compress', 'Siqilishini kuting', 'Дождитесь сжатия'],
  siteToolCompressPdfStep2Text: [
    'Page content is packed tighter and repeated parts are stored once.',
    'Sahifa mazmuni zichroq joylanadi, takrorlangan qismlar bir marta saqlanadi.',
    'Содержимое страниц упаковывается плотнее, повторы хранятся один раз.',
  ],
  siteToolCompressPdfStep3Title: ['Download the result', 'Natijani yuklab oling', 'Скачайте результат'],
  siteToolCompressPdfStep3Text: [
    'See the new size and download the lighter file.',
    'Yangi hajmni ko‘ring va yengilroq faylni yuklab oling.',
    'Посмотрите новый размер и скачайте облегчённый файл.',
  ],
  siteToolCompressPdfDetailsTitle: [
    'How much smaller will it get?',
    'Fayl qanchalik kichrayadi?',
    'Насколько уменьшится файл?',
  ],
  siteToolCompressPdfDetailsBody: [
    'It depends on what is inside. Files with repeated elements or loosely packed pages shrink the most; an already compact PDF may barely change. If the saving is under 1%, you get “no change needed” and the task doesn’t count.',
    'Bu fayl ichida nima borligiga bog‘liq. Takrorlanuvchi elementlari ko‘p yoki sahifalari zich joylanmagan fayllar ko‘proq kichrayadi, allaqachon ixcham PDF esa deyarli o‘zgarmasligi mumkin. Hajm 1%ga ham kamaymasa, natija «O‘zgarishsiz» deb chiqadi va limit sarflanmaydi.',
    'Зависит от содержимого. Сильнее всего сжимаются файлы с повторяющимися элементами и неплотно упакованными страницами; компактный PDF может почти не измениться. Если экономия меньше 1%, вы увидите «Изменения не нужны», и задача не засчитается.',
  ],
  siteToolCompressPdfTip1: [
    'Still too big for the bot? Split the PDF into parts with Split PDF and send them one by one.',
    'Fayl bot uchun hali ham kattami? «PDFni qismlarga bo‘lish» bilan bo‘ling va qismlarni birma-bir yuboring.',
    'Всё ещё слишком большой для бота? Разделите PDF на части инструментом «Разделить PDF» и отправьте по очереди.',
  ],
  siteToolCompressPdfTip2: [
    'Scanned pages are pictures and shrink less. Send only the pages you need with Extract pages.',
    'Skanerlangan sahifalar aslida rasm, shuning uchun kamroq kichrayadi. «Sahifalarni ajratib olish» bilan faqat kerakli sahifalarni yuboring.',
    'Сканы — это картинки, они сжимаются слабее. Отправьте только нужные страницы через «Извлечь страницы».',
  ],
  siteToolCompressPdfLimitNote: [
    'A compression that saves under 1% doesn’t use a file task.',
    'Hajm 1%ga ham kamaymasa, fayl amali sarflanmaydi.',
    'Сжатие с экономией меньше 1% не расходует задачу.',
  ],

  // ── split-pdf ──
  siteToolSplitPdfName: ['Split PDF', 'PDFni qismlarga bo‘lish', 'Разделить PDF'],
  siteToolSplitPdfLine: [
    'Cut one PDF into several files',
    'Bitta PDFni bir nechta faylga bo‘ling',
    'Один PDF — несколько файлов',
  ],
  siteToolSplitPdfDesc: [
    'Split by page ranges or into single pages',
    'Sahifa oraliqlari bo‘yicha yoki sahifama-sahifa bo‘ling',
    'По диапазонам страниц или по одной странице',
  ],
  siteToolSplitPdfH1: ['Split a PDF file', 'PDF faylni ajratish', 'Разделить PDF-файл'],
  siteToolSplitPdfLead: [
    'Break a long PDF into parts: chapters, separate invoices or one file per page. Each range you set becomes its own PDF.',
    'Ko‘p sahifali PDFni qismlarga bo‘ling: boblarga, alohida hisob-fakturalarga yoki har bir sahifasini alohida faylga. Siz belgilagan har bir oraliq alohida PDF bo‘ladi.',
    'Разбейте длинный PDF на части: главы, отдельные счета или по файлу на страницу. Каждый заданный диапазон станет отдельным PDF.',
  ],
  siteToolSplitPdfChip1: ['Ranges like 1-3, 4-10', '1-3, 4-10 kabi oraliqlar', 'Диапазоны вида 1-3, 4-10'],
  siteToolSplitPdfChip2: ['One file per range', 'Har oraliq — alohida fayl', 'Файл на каждый диапазон'],
  siteToolSplitPdfChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolSplitPdfDropTitle: ['Add the PDF to split', 'Bo‘linadigan PDF', 'PDF для разделения'],
  siteToolSplitPdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolSplitPdfDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolSplitPdfHowToTitle: [
    'How to split a PDF into parts',
    'PDFni qismlarga qanday bo‘lish mumkin',
    'Как разделить PDF на части',
  ],
  siteToolSplitPdfStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolSplitPdfStep1Text: [
    'Choose the document you want to divide.',
    'Bo‘lmoqchi bo‘lgan hujjatni tanlang.',
    'Выберите документ, который нужно разделить.',
  ],
  siteToolSplitPdfStep2Title: ['Set the ranges', 'Oraliqlarni yozing', 'Задайте диапазоны'],
  siteToolSplitPdfStep2Text: [
    'Type ranges such as 1-3 and 4-10, or leave them empty to get every page apart.',
    '1-3 va 4-10 kabi oraliqlarni yozing yoki har sahifani alohida olish uchun bo‘sh qoldiring.',
    'Введите диапазоны, например 1-3 и 4-10, или оставьте пустым — каждая страница станет отдельным файлом.',
  ],
  siteToolSplitPdfStep3Title: ['Download the parts', 'Qismlarni yuklab oling', 'Скачайте части'],
  siteToolSplitPdfStep3Text: [
    'Each range arrives as a separate PDF, numbered in order.',
    'Har bir oraliq tartib raqami bilan alohida PDF bo‘lib keladi.',
    'Каждый диапазон приходит отдельным PDF с порядковым номером.',
  ],
  siteToolSplitPdfDetailsTitle: [
    'Split or extract: which one?',
    'Bo‘lish yoki ajratib olish?',
    'Разделить или извлечь?',
  ],
  siteToolSplitPdfDetailsBody: [
    'Split gives you several files at once, one per range. If you only need a few pages in one new file, Extract pages is quicker. Ranges may overlap, so one page can appear in two parts.',
    'Bo‘lish bir yo‘la bir nechta fayl beradi: har oraliq uchun bittadan. Bitta yangi faylda bir necha sahifa kerak bo‘lsa, «Sahifalarni ajratib olish» tezroq. Oraliqlar ustma-ust tushishi mumkin, shunda bitta sahifa ikki qismda bo‘ladi.',
    'Разделение сразу даёт несколько файлов, по одному на диапазон. Если нужны лишь несколько страниц в одном файле, быстрее «Извлечь страницы». Диапазоны могут пересекаться, и тогда страница попадёт в две части.',
  ],
  siteToolSplitPdfTip1: [
    'Sending a big scan through the bot? Split it into parts under 20 MB each.',
    'Katta skanerlangan faylni botga yubormoqchimisiz? Uni har biri 20 MBdan kichik qismlarga bo‘ling.',
    'Хотите отправить большой скан через бота? Разделите его на части меньше 20 МБ.',
  ],
  siteToolSplitPdfTip2: [
    'Leave the ranges empty and every page is saved as its own PDF.',
    'Oraliqlarni bo‘sh qoldirsangiz, har bir sahifa alohida PDF bo‘lib saqlanadi.',
    'Оставьте диапазоны пустыми, и каждая страница сохранится отдельным PDF.',
  ],
  siteToolSplitPdfLimitNote: [
    'One split is one file task, however many parts it makes.',
    'Nechta qism chiqsa ham, bo‘lish bitta fayl amali hisoblanadi.',
    'Одно разделение — одна задача, сколько бы частей ни получилось.',
  ],

  // ── extract-pdf-pages ──
  siteToolExtractPdfPagesName: ['Extract pages', 'Sahifalarni ajratib olish', 'Извлечь страницы'],
  siteToolExtractPdfPagesLine: [
    'Keep only the pages you need',
    'Faqat kerakli sahifalarni oling',
    'Только нужные страницы',
  ],
  siteToolExtractPdfPagesDesc: [
    'Copy chosen pages into a new PDF',
    'Tanlangan sahifalarni yangi PDFga ko‘chiring',
    'Выбранные страницы — в новый PDF',
  ],
  siteToolExtractPdfPagesH1: [
    'Extract pages from a PDF',
    'PDFdan kerakli sahifalarni ajratib olish',
    'Извлечь нужные страницы из PDF',
  ],
  siteToolExtractPdfPagesLead: [
    'Take a few pages out of a long document: the signed page of a contract, one chapter, a single certificate. You get a new PDF with just those pages.',
    'Uzun hujjatdan bir necha sahifani ajratib oling: shartnomaning imzolangan sahifasi, bitta bob yoki bitta sertifikat. Faqat shu sahifalardan iborat yangi PDF olasiz.',
    'Возьмите из длинного документа несколько страниц: подписанный лист договора, одну главу, отдельную справку. Вы получите новый PDF только с ними.',
  ],
  siteToolExtractPdfPagesChip1: [
    'Any pages, e.g. 1,3,5-7',
    'Istalgan sahifa: 1,3,5-7',
    'Любые страницы: 1,3,5-7',
  ],
  siteToolExtractPdfPagesChip2: ['Original stays unchanged', 'Asl fayl o‘zgarmaydi', 'Оригинал не меняется'],
  siteToolExtractPdfPagesChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolExtractPdfPagesDropTitle: ['Add the source PDF', 'Asl PDFni qo‘shing', 'Добавьте исходный PDF'],
  siteToolExtractPdfPagesDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolExtractPdfPagesDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolExtractPdfPagesHowToTitle: [
    'How to extract pages from a PDF',
    'PDFdan sahifalarni qanday ajratib olish mumkin',
    'Как извлечь страницы из PDF',
  ],
  siteToolExtractPdfPagesStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolExtractPdfPagesStep1Text: [
    'Choose the document that holds the pages you need.',
    'Kerakli sahifalar joylashgan hujjatni tanlang.',
    'Выберите документ, в котором есть нужные страницы.',
  ],
  siteToolExtractPdfPagesStep2Title: ['Pick the pages', 'Sahifalarni tanlang', 'Укажите страницы'],
  siteToolExtractPdfPagesStep2Text: [
    'List them with commas and dashes, for example 2,5,8-10.',
    'Ularni vergul va chiziqcha bilan yozing, masalan: 2,5,8-10.',
    'Перечислите их через запятую и дефис, например 2,5,8-10.',
  ],
  siteToolExtractPdfPagesStep3Title: [
    'Download the new PDF',
    'Yangi PDFni yuklab oling',
    'Скачайте новый PDF',
  ],
  siteToolExtractPdfPagesStep3Text: [
    'Only the chosen pages, in one file. The source stays complete.',
    'Tanlangan sahifalar bitta faylga jamlanadi. Asl fayl to‘liqligicha qoladi.',
    'Только выбранные страницы в одном файле. Исходник остаётся целым.',
  ],
  siteToolExtractPdfPagesDetailsTitle: [
    'A new file, the original untouched',
    'Yangi fayl, asl nusxa o‘zgarmaydi',
    'Новый файл, оригинал цел',
  ],
  siteToolExtractPdfPagesDetailsBody: [
    'Extracting copies the pages you list into a fresh PDF and leaves your upload as it was. Pages can be far apart, like 2, 9 and 15. Need several files at once? Use Split PDF.',
    'Ajratib olishda siz yozgan sahifalar yangi PDFga ko‘chiriladi, yuklagan faylingiz esa o‘zgarmaydi. Sahifalar ketma-ket bo‘lishi shart emas, masalan 2, 9 va 15. Bir yo‘la bir nechta fayl kerakmi? «PDFni qismlarga bo‘lish»dan foydalaning.',
    'Извлечение копирует указанные страницы в новый PDF, а загруженный файл остаётся как был. Страницы могут идти вразброс, например 2, 9 и 15. Нужно сразу несколько файлов? Используйте «Разделить PDF».',
  ],
  siteToolExtractPdfPagesTip1: [
    'Need to send one page from a long file? Extract it and send that page on its own.',
    'Uzun fayldan bitta sahifani yuborish kerakmi? Uni ajratib oling va alohida yuboring.',
    'Нужно отправить одну страницу из длинного файла? Извлеките её и отправьте отдельно.',
  ],
  siteToolExtractPdfPagesTip2: [
    'Want to drop a few pages and keep the rest? Delete pages is the shorter route.',
    'Bir nechta sahifani olib tashlab, qolganini qoldirmoqchimisiz? Buni «Sahifalarni o‘chirish» bilan qilish osonroq.',
    'Хотите убрать пару страниц, а остальное оставить? Быстрее через «Удалить страницы из PDF».',
  ],
  siteToolExtractPdfPagesLimitNote: [
    'Extracting is one file task, whatever number of pages you pick.',
    'Nechta sahifa tanlasangiz ham, ajratib olish bitta fayl amali hisoblanadi.',
    'Извлечение — одна задача, сколько бы страниц вы ни выбрали.',
  ],

  // ── delete-pdf-pages ──
  siteToolDeletePdfPagesName: ['Delete pages', 'Sahifalarni o‘chirish', 'Удалить страницы'],
  siteToolDeletePdfPagesLine: [
    'Remove blank or extra pages',
    'Bo‘sh va ortiqcha sahifalarni olib tashlang',
    'Уберите пустые и лишние страницы',
  ],
  siteToolDeletePdfPagesDesc: [
    'Drop the pages you don’t need, keep the rest',
    'Keraksiz sahifalarni olib tashlang, qolgani saqlanadi',
    'Удалите лишнее, остальное сохранится',
  ],
  siteToolDeletePdfPagesH1: [
    'Remove pages from a PDF',
    'PDF sahifalarini olib tashlash',
    'Удалить лишние страницы из PDF',
  ],
  siteToolDeletePdfPagesLead: [
    'Remove blank pages, duplicates or an old cover from a PDF. Choose the pages to take out and download the document without them.',
    'PDFdagi bo‘sh va takroriy sahifalarni yoki eski muqovani olib tashlang. Keraksiz sahifalarni belgilang va hujjatni ularsiz yuklab oling.',
    'Уберите из PDF пустые страницы, дубли или старую обложку. Отметьте лишние страницы и скачайте документ без них.',
  ],
  siteToolDeletePdfPagesChip1: [
    'Pages like 2,7,10-12',
    '2,7,10-12 kabi sahifalar',
    'Страницы вида 2,7,10-12',
  ],
  siteToolDeletePdfPagesChip2: ['Original stays unchanged', 'Asl fayl o‘zgarmaydi', 'Оригинал не меняется'],
  siteToolDeletePdfPagesChip3: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolDeletePdfPagesDropTitle: ['Add the PDF to clean up', 'Tozalanadigan PDF', 'PDF для очистки'],
  siteToolDeletePdfPagesDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolDeletePdfPagesDropNote: [
    'One PDF up to 1,000 pages. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 1 000 sahifagacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 1000 страниц. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolDeletePdfPagesHowToTitle: [
    'How to remove pages from a PDF',
    'PDFdan sahifalarni qanday olib tashlash mumkin',
    'Как удалить страницы из PDF',
  ],
  siteToolDeletePdfPagesStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolDeletePdfPagesStep1Text: [
    'Choose the document with pages you want gone.',
    'Ortiqcha sahifalari bor hujjatni tanlang.',
    'Выберите документ с лишними страницами.',
  ],
  siteToolDeletePdfPagesStep2Title: [
    'Mark pages to remove',
    'Keraksiz sahifalarni belgilang',
    'Отметьте лишние страницы',
  ],
  siteToolDeletePdfPagesStep2Text: [
    'Enter their numbers, for example 1 for the cover or 8-9 for blank pages.',
    'Ularning raqamini yozing: masalan, muqova uchun 1, bo‘sh sahifalar uchun 8-9.',
    'Введите номера: например, 1 для обложки или 8-9 для пустых страниц.',
  ],
  siteToolDeletePdfPagesStep3Title: ['Download the result', 'Natijani yuklab oling', 'Скачайте результат'],
  siteToolDeletePdfPagesStep3Text: [
    'The remaining pages keep their order in a new PDF.',
    'Qolgan sahifalar yangi PDFda o‘z tartibida turadi.',
    'Оставшиеся страницы сохранят порядок в новом PDF.',
  ],
  siteToolDeletePdfPagesDetailsTitle: [
    'Nothing is lost for good',
    'Hech narsa butunlay yo‘qolmaydi',
    'Ничего не теряется навсегда',
  ],
  siteToolDeletePdfPagesDetailsBody: [
    'Deleting works on a copy. Your uploaded file stays complete, so if you remove the wrong page, run the task again with a different list. Remaining pages keep their order.',
    'Sahifalar fayl nusxasidan o‘chiriladi. Yuklagan faylingiz to‘liq qoladi: noto‘g‘ri sahifani olib tashlasangiz, amalni boshqa sahifa raqamlari bilan qayta bajaring. Qolgan sahifalar tartibi o‘zgarmaydi.',
    'Удаление работает с копией. Загруженный файл остаётся целым: если убрали не ту страницу, запустите задачу заново с другим списком. Порядок оставшихся страниц сохраняется.',
  ],
  siteToolDeletePdfPagesTip1: [
    'Removing most of a file? It is quicker to list the pages you keep in Extract pages.',
    'Faylning ko‘p qismini o‘chirmoqchimisiz? Unda «Sahifalarni ajratib olish»da qoladigan sahifalarni yozish tezroq.',
    'Удаляете большую часть файла? Быстрее перечислить нужные страницы в «Извлечь страницы».',
  ],
  siteToolDeletePdfPagesTip2: [
    'Pages in the wrong order rather than extra? Fix them with Reorder pages instead.',
    'Sahifalar ortiqcha emas, shunchaki aralashib ketganmi? Unda «Sahifalar tartibini o‘zgartirish»dan foydalaning.',
    'Страницы не лишние, а перепутаны? Тогда поможет «Поменять страницы местами».',
  ],
  siteToolDeletePdfPagesLimitNote: [
    'Deleting pages uses one file task per document.',
    'Bitta hujjatdan sahifalarni o‘chirish bitta fayl amali hisoblanadi.',
    'Удаление страниц — одна задача на документ.',
  ],

  // ── reorder-pdf-pages ──
  siteToolReorderPdfPagesName: [
    'Reorder pages',
    'Sahifalar tartibini o‘zgartirish',
    'Поменять страницы местами',
  ],
  siteToolReorderPdfPagesLine: [
    'Put pages in the right order',
    'Sahifalarni to‘g‘ri tartibga keltiring',
    'Расставьте страницы по порядку',
  ],
  siteToolReorderPdfPagesDesc: [
    'Set a new page order, nothing else changes',
    'Sahifalarni yangi tartibda joylang, qolgani o‘zgarmaydi',
    'Новый порядок страниц, остальное как было',
  ],
  siteToolReorderPdfPagesH1: [
    'Rearrange PDF pages',
    'PDF sahifalarining o‘rnini almashtirish',
    'Изменить порядок страниц PDF',
  ],
  siteToolReorderPdfPagesLead: [
    'Scanned pages came out of order, or an appendix belongs at the end? Set the order you want and download the same PDF with its pages rearranged.',
    'Skanerlangan sahifalar aralashib ketdimi yoki ilova oxirida turishi kerakmi? Sahifalarni kerakli tartibda joylang va o‘sha PDFni yangi tartibda yuklab oling.',
    'Скан лёг не по порядку или приложение должно стоять в конце? Задайте нужный порядок и скачайте тот же PDF с переставленными страницами.',
  ],
  siteToolReorderPdfPagesChip1: ['Any new page order', 'Istalgan yangi tartib', 'Любой новый порядок'],
  siteToolReorderPdfPagesChip2: ['Content stays as it is', 'Mazmun o‘zgarmaydi', 'Содержимое не меняется'],
  siteToolReorderPdfPagesChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolReorderPdfPagesDropTitle: [
    'Add the PDF to rearrange',
    'Tartiblanadigan PDF',
    'PDF для перестановки',
  ],
  siteToolReorderPdfPagesDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolReorderPdfPagesDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolReorderPdfPagesHowToTitle: [
    'How to rearrange PDF pages',
    'PDF sahifalari tartibini qanday o‘zgartirish mumkin',
    'Как изменить порядок страниц PDF',
  ],
  siteToolReorderPdfPagesStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolReorderPdfPagesStep1Text: [
    'Choose the document whose pages are mixed up.',
    'Sahifalari aralashib ketgan hujjatni tanlang.',
    'Выберите документ с перепутанными страницами.',
  ],
  siteToolReorderPdfPagesStep2Title: ['Set the new order', 'Tartibni belgilang', 'Задайте новый порядок'],
  siteToolReorderPdfPagesStep2Text: [
    'Put each page where it belongs, from first to last.',
    'Har bir sahifani boshidan oxirigacha o‘z joyiga qo‘ying.',
    'Поставьте каждую страницу на своё место, от первой до последней.',
  ],
  siteToolReorderPdfPagesStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolReorderPdfPagesStep3Text: [
    'Same pages, same content, now in the order you set.',
    'Sahifalar va mazmun o‘sha-o‘sha, faqat endi siz belgilagan tartibda.',
    'Те же страницы и то же содержимое, но в вашем порядке.',
  ],
  siteToolReorderPdfPagesDetailsTitle: [
    'Only the order changes',
    'Faqat tartib o‘zgaradi',
    'Меняется только порядок',
  ],
  siteToolReorderPdfPagesDetailsBody: [
    'Pages are moved, not redrawn: text, images and page size stay exactly as they were. To turn a sideways page upright, use Rotate PDF; to drop a page, use Delete pages.',
    'Sahifalar qayta chizilmaydi, faqat joyi o‘zgaradi: matn, rasmlar va sahifa o‘lchami avvalgidek qoladi. Yonboshlagan sahifani to‘g‘rilash uchun «PDF sahifalarini burish», ortiqchasini olib tashlash uchun «Sahifalarni o‘chirish» bor.',
    'Страницы переставляются, а не перерисовываются: текст, изображения и размер остаются прежними. Чтобы выровнять боковую страницу, есть «Повернуть PDF», чтобы убрать лишнюю — «Удалить страницы из PDF».',
  ],
  siteToolReorderPdfPagesTip1: [
    'Scanned a double-sided document out of order? Reorder the pages once instead of rescanning.',
    'Ikki tomonlama hujjat aralash skanerlandimi? Qayta skanerlash o‘rniga sahifalarni bir marta tartiblang.',
    'Двусторонний документ отсканировался вперемешку? Переставьте страницы вместо повторного сканирования.',
  ],
  siteToolReorderPdfPagesTip2: [
    'Combining files? Set the file order in Merge PDF first, then fine-tune single pages here.',
    'Bir nechta faylni birlashtiryapsizmi? Avval «PDF birlashtirish»da fayllar tartibini belgilang, keyin bu yerda alohida sahifalarni joy-joyiga qo‘ying.',
    'Собираете файлы вместе? Сначала задайте порядок файлов в «Объединить PDF», затем поправьте отдельные страницы здесь.',
  ],
  siteToolReorderPdfPagesLimitNote: [
    'Reordering one PDF is one file task on the Free plan.',
    'Free tarifida bitta PDF sahifalarini tartiblash bitta fayl amali hisoblanadi.',
    'На тарифе Free перестановка в одном PDF — одна задача.',
  ],

  // ── rotate-pdf ──
  siteToolRotatePdfName: ['Rotate PDF', 'PDF sahifalarini burish', 'Повернуть PDF'],
  siteToolRotatePdfLine: [
    'Turn sideways pages upright',
    'Yonboshlagan sahifalarni to‘g‘rilang',
    'Выровняйте боковые страницы',
  ],
  siteToolRotatePdfDesc: [
    'Turn all or chosen pages by 90, 180 or 270°',
    'Barcha yoki tanlangan sahifalarni 90, 180 yoki 270°ga buring',
    'Поворот всех или выбранных страниц на 90, 180, 270°',
  ],
  siteToolRotatePdfH1: ['Rotate PDF pages', 'PDF sahifalarini burish', 'Повернуть страницы PDF'],
  siteToolRotatePdfLead: [
    'A landscape table or a page scanned upside down? Turn the pages you choose by 90, 180 or 270 degrees and keep the PDF that way for good.',
    'Yotiq jadval yoki teskari skanerlangan sahifa bormi? Tanlangan sahifalarni 90, 180 yoki 270 gradusga buring va PDFni shu holatda saqlab qoling.',
    'Альбомная таблица или страница, отсканированная вверх ногами? Поверните нужные страницы на 90, 180 или 270 градусов и сохраните PDF таким навсегда.',
  ],
  siteToolRotatePdfChip1: ['90°, 180° or 270°', '90°, 180° yoki 270°', '90°, 180° или 270°'],
  siteToolRotatePdfChip2: ['All pages or a few', 'Barcha sahifa yoki bir qismi', 'Все страницы или часть'],
  siteToolRotatePdfChip3: ['Saved in the file', 'Faylda saqlanadi', 'Сохраняется в файле'],
  siteToolRotatePdfDropTitle: ['Add the PDF to rotate', 'Buriladigan PDF', 'PDF для поворота'],
  siteToolRotatePdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolRotatePdfDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolRotatePdfHowToTitle: [
    'How to rotate PDF pages',
    'PDF sahifalarini qanday burish mumkin',
    'Как повернуть страницы PDF',
  ],
  siteToolRotatePdfStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolRotatePdfStep1Text: [
    'Choose the document with pages facing the wrong way.',
    'Sahifalari noto‘g‘ri turgan hujjatni tanlang.',
    'Выберите документ со страницами, повёрнутыми не туда.',
  ],
  siteToolRotatePdfStep2Title: [
    'Choose pages and angle',
    'Sahifa va burchakni tanlang',
    'Выберите страницы и угол',
  ],
  siteToolRotatePdfStep2Text: [
    'Pick the pages, or all of them, and turn them by 90, 180 or 270 degrees.',
    'Sahifalarni yoki hammasini tanlab, 90, 180 yoki 270 gradusga buring.',
    'Отметьте страницы или все сразу и поверните на 90, 180 или 270 градусов.',
  ],
  siteToolRotatePdfStep3Title: ['Download the result', 'Natijani yuklab oling', 'Скачайте результат'],
  siteToolRotatePdfStep3Text: [
    'The new orientation is stored in the PDF and shows in any viewer.',
    'Yangi holat PDFda saqlanadi va istalgan dasturda shunday ochiladi.',
    'Новая ориентация сохраняется в PDF и видна в любой программе.',
  ],
  siteToolRotatePdfDetailsTitle: [
    'Rotation that stays put',
    'Burilish saqlanib qoladi',
    'Поворот сохраняется',
  ],
  siteToolRotatePdfDetailsBody: [
    'Unlike turning the view in a reader, this changes the page itself, so the PDF opens the right way for everyone. Nothing else on the page changes, and other pages stay as they were.',
    'Bu ko‘rish dasturida ekranni burish emas: sahifaning o‘zi buriladi, shuning uchun PDF hammada to‘g‘ri ochiladi. Sahifadagi boshqa narsalar o‘zgarmaydi, qolgan sahifalar ham avvalgidek qoladi.',
    'В отличие от поворота в просмотрщике, меняется сама страница, поэтому PDF у всех открывается правильно. Больше на странице ничего не меняется, остальные страницы остаются как были.',
  ],
  siteToolRotatePdfTip1: [
    'Turn only the landscape pages, such as wide tables, and leave the text pages as they are.',
    'Faqat yotiq sahifalarni, masalan keng jadvallarni buring, matnli sahifalarni o‘z holicha qoldiring.',
    'Поворачивайте только альбомные страницы, например широкие таблицы, а текстовые оставьте как есть.',
  ],
  siteToolRotatePdfTip2: [
    'Making a PDF from phone photos? JPG to PDF can pick the page orientation for you.',
    'Telefon suratlaridan PDF qilyapsizmi? «Rasmni PDF qilish» sahifaning tik yoki yotiq bo‘lishini o‘zi tanlay oladi.',
    'Делаете PDF из фото с телефона? «JPG в PDF» может сам выбрать ориентацию страниц.',
  ],
  siteToolRotatePdfLimitNote: [
    'Rotating any number of pages in one PDF is one file task.',
    'Bitta PDFdagi nechta sahifani bursangiz ham, bitta fayl amali hisoblanadi.',
    'Поворот любого числа страниц в одном PDF — одна задача.',
  ],

  // ── jpg-to-pdf ──
  siteToolJpgToPdfName: ['JPG to PDF', 'Rasmni PDF qilish', 'JPG в PDF'],
  siteToolJpgToPdfLine: ['Turn photos into one PDF', 'Suratlardan bitta PDF yarating', 'Фото — в один PDF'],
  siteToolJpgToPdfDesc: [
    'JPG, PNG or WEBP into a PDF, AI scan if you want it',
    'JPG, PNG yoki WEBPdan PDF, xohlasangiz AI skaner bilan',
    'JPG, PNG, WEBP в PDF, по желанию с ИИ-сканером',
  ],
  siteToolJpgToPdfH1: [
    'Convert images to PDF',
    'Rasmlarni PDFga aylantirish',
    'Конвертировать фото и JPG в PDF',
  ],
  siteToolJpgToPdfLead: [
    'Photograph a contract, receipts or homework and get a neat PDF. Turn on AI scan and photos of documents are straightened and cleaned, so phone shots look like scanned pages.',
    'Shartnoma, cheklar yoki uy vazifasini suratga oling va ozoda PDF oling. AI skanerni yoqsangiz, hujjat suratlari tekislanadi va tozalanadi, telefonda olingan surat skanerlangandek ko‘rinadi.',
    'Сфотографируйте договор, чеки или домашнее задание и получите аккуратный PDF. Включите ИИ-сканер, и фото документов выровняются, очистятся и будут выглядеть как скан.',
  ],
  siteToolJpgToPdfChip1: ['JPG, PNG and WEBP', 'JPG, PNG va WEBP', 'JPG, PNG и WEBP'],
  siteToolJpgToPdfChip2: ['Up to 50 images', '50 tagacha rasm', 'До 50 изображений'],
  siteToolJpgToPdfChip3: ['AI scan', 'AI skaner', 'ИИ-сканер'],
  siteToolJpgToPdfDropTitle: ['Add your images', 'Rasmlaringizni qo‘shing', 'Добавьте изображения'],
  siteToolJpgToPdfDropButton: ['Choose images', 'Rasm tanlash', 'Выбрать изображения'],
  siteToolJpgToPdfDropNote: [
    'JPG, PNG or WEBP, up to 50 images. Sign in with Telegram, email or Google to run the task.',
    'JPG, PNG yoki WEBP, 50 tagacha rasm. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'JPG, PNG или WEBP, до 50 изображений. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolJpgToPdfHowToTitle: [
    'How to convert images to PDF',
    'Rasmlarni qanday PDF qilish mumkin',
    'Как сделать PDF из фото',
  ],
  siteToolJpgToPdfStep1Title: ['Add your photos', 'Suratlarni qo‘shing', 'Добавьте фото'],
  siteToolJpgToPdfStep1Text: [
    'Upload pictures from your gallery or computer.',
    'Galereya yoki kompyuterdan rasmlarni yuklang.',
    'Загрузите снимки из галереи или с компьютера.',
  ],
  siteToolJpgToPdfStep2Title: ['Put them in order', 'Tartibga soling', 'Расставьте по порядку'],
  siteToolJpgToPdfStep2Text: [
    'Each image becomes one page. Pick A4 or another paper size if you need one.',
    'Har bir rasm bitta sahifa bo‘ladi. Kerak bo‘lsa, A4 yoki boshqa qog‘oz o‘lchamini tanlang.',
    'Каждое изображение станет страницей. При необходимости выберите A4 или другой формат.',
  ],
  siteToolJpgToPdfStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolJpgToPdfStep3Text: [
    'With AI scan on, document photos come out straightened, ready to send.',
    'AI skaner yoqilgan bo‘lsa, hujjat suratlari tekislangan holda chiqadi va yuborishga tayyor bo‘ladi.',
    'С ИИ-сканером фото документов получаются выровненными и готовыми к отправке.',
  ],
  siteToolJpgToPdfDetailsTitle: [
    'Phone photos that look scanned',
    'Skanerlangandek ko‘rinadigan telefon suratlari',
    'Фото с телефона как скан',
  ],
  siteToolJpgToPdfDetailsBody: [
    'Turn on AI scan, and when a photo shows a document its edges are found and the page is straightened. Other images keep their shape, and with AI scan off every photo goes in as it is. Pages fit the picture by default, or you can choose A4, Letter or the original size.',
    'AI skaner yoqilgan bo‘lsa, suratdagi hujjatning chetlari topiladi va sahifa tekislanadi. Boshqa rasmlar o‘z shaklini saqlaydi, AI skaner o‘chiq bo‘lsa esa barcha suratlar o‘zgarishsiz joylanadi. Sahifa odatda rasmga moslashadi, xohlasangiz A4, Letter yoki asl o‘lchamni tanlang.',
    'С включённым ИИ-сканером у фото документа находятся края, а страница выравнивается. Остальные изображения сохраняют форму, а без ИИ-сканера все фото попадают в PDF как есть. По умолчанию страница подстраивается под снимок, но можно выбрать A4, Letter или исходный размер.',
  ],
  siteToolJpgToPdfTip1: [
    'On your phone, the Telegram bot is the quickest route: send it photos and get a PDF back.',
    'Telefonda eng tez yo‘l — Telegram bot: unga suratlarni yuboring, u sizga PDF qaytaradi.',
    'С телефона удобнее всего через Telegram-бот: отправьте ему фото и получите PDF.',
  ],
  siteToolJpgToPdfTip2: [
    'Want to search or copy the text later? Run the PDF through Make PDF searchable.',
    'Keyinroq matnni qidirish yoki nusxalash kerak bo‘ladimi? PDFni «Qidiriladigan PDF qilish» vositasidan o‘tkazing.',
    'Хотите потом искать и копировать текст? Пропустите PDF через «PDF с распознаванием текста».',
  ],
  siteToolJpgToPdfLimitNote: [
    'One PDF made from up to 50 images is one file task.',
    '50 tagacha rasmdan bitta PDF qilish bitta fayl amali hisoblanadi.',
    'Один PDF из 50 изображений и меньше — одна задача.',
  ],

  // ── pdf-to-jpg ──
  siteToolPdfToJpgName: ['PDF to JPG', 'PDFni rasmga aylantirish', 'PDF в JPG'],
  siteToolPdfToJpgLine: [
    'Save each page as an image',
    'Har sahifani rasm qilib saqlang',
    'Каждая страница — картинка',
  ],
  siteToolPdfToJpgDesc: [
    'Pages as JPG or PNG images, all or chosen',
    'Barcha yoki tanlangan sahifalar JPG yoki PNG rasm bo‘ladi',
    'Страницы в JPG или PNG, все или выбранные',
  ],
  siteToolPdfToJpgH1: [
    'Convert PDF to JPG images',
    'PDF sahifalarini JPG rasmga aylantirish',
    'Конвертировать PDF в JPG',
  ],
  siteToolPdfToJpgLead: [
    'Need a page for a slide, a post or a chat? Turn PDF pages into JPG or PNG images, every page or only the ones you choose.',
    'Slayd, post yoki chat uchun sahifa rasmi kerakmi? PDF sahifalarini JPG yoki PNG rasmga aylantiring: hammasini yoki faqat tanlanganlarini.',
    'Нужна страница для слайда, поста или чата? Превратите страницы PDF в картинки JPG или PNG — все или только выбранные.',
  ],
  siteToolPdfToJpgChip1: ['JPG or PNG', 'JPG yoki PNG', 'JPG или PNG'],
  siteToolPdfToJpgChip2: [
    'All pages or chosen ones',
    'Barcha yoki tanlangan sahifa',
    'Все или выбранные страницы',
  ],
  siteToolPdfToJpgChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolPdfToJpgDropTitle: ['Add the PDF to convert', 'Aylantiriladigan PDF', 'PDF для конвертации'],
  siteToolPdfToJpgDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolPdfToJpgDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Bitta PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolPdfToJpgHowToTitle: [
    'How to convert PDF to JPG',
    'PDFni JPGga qanday aylantirish mumkin',
    'Как конвертировать PDF в JPG',
  ],
  siteToolPdfToJpgStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolPdfToJpgStep1Text: [
    'Choose the document you want as pictures.',
    'Rasm ko‘rinishida kerak bo‘lgan hujjatni tanlang.',
    'Выберите документ, который нужен в виде картинок.',
  ],
  siteToolPdfToJpgStep2Title: [
    'Pick format and pages',
    'Format va sahifalarni tanlang',
    'Выберите формат и страницы',
  ],
  siteToolPdfToJpgStep2Text: [
    'JPG for lighter files, PNG for crisp text and lines. All pages or a few.',
    'Yengil fayl uchun JPG, aniq matn va chiziqlar uchun PNG. Hamma sahifa yoki bir nechtasi.',
    'JPG — для лёгких файлов, PNG — для чёткого текста и линий. Все страницы или несколько.',
  ],
  siteToolPdfToJpgStep3Title: ['Download the images', 'Rasmlarni yuklab oling', 'Скачайте изображения'],
  siteToolPdfToJpgStep3Text: [
    'Every chosen page arrives as its own image.',
    'Tanlangan har bir sahifa alohida rasm bo‘lib keladi.',
    'Каждая выбранная страница приходит отдельной картинкой.',
  ],
  siteToolPdfToJpgDetailsTitle: [
    'JPG or PNG: which to pick',
    'JPG yoki PNG: qaysi biri?',
    'JPG или PNG: что выбрать',
  ],
  siteToolPdfToJpgDetailsBody: [
    'JPG files are lighter and suit photos and sharing in chats. PNG keeps text, charts and thin lines crisp. Each page becomes one image; the PDF itself is not changed.',
    'JPG yengilroq, suratlar va chatda ulashish uchun qulay. PNG matn, diagramma va ingichka chiziqlarni aniq saqlaydi. Har bir sahifa bitta rasm bo‘ladi, PDFning o‘zi esa o‘zgarmaydi.',
    'JPG легче и подходит для фото и отправки в чат. PNG сохраняет чёткость текста, графиков и тонких линий. Каждая страница становится картинкой, а сам PDF не меняется.',
  ],
  siteToolPdfToJpgTip1: [
    'Only need the cover for a post? Enter page 1 and skip the rest.',
    'Post uchun faqat muqova kerakmi? Faqat 1-sahifani yozing.',
    'Для поста нужна только обложка? Укажите страницу 1, остальные не нужны.',
  ],
  siteToolPdfToJpgTip2: [
    'Going the other way? JPG to PDF turns pictures back into one document.',
    'Teskarisi kerakmi? «Rasmni PDF qilish» rasmlarni yana bitta PDF hujjatga jamlaydi.',
    'Нужно наоборот? «JPG в PDF» соберёт картинки обратно в один документ.',
  ],
  siteToolPdfToJpgLimitNote: [
    'Turning any number of pages into images is one file task.',
    'Nechta sahifani rasmga aylantirsangiz ham, bitta fayl amali hisoblanadi.',
    'Превращение любого числа страниц в картинки — одна задача.',
  ],

  // ── word-to-pdf ──
  siteToolWordToPdfName: ['Word to PDF', 'Wordni PDFga aylantirish', 'Word в PDF'],
  siteToolWordToPdfLine: ['Turn a .docx into a PDF', '.docx faylni PDFga aylantiring', 'Из .docx в PDF'],
  siteToolWordToPdfDesc: [
    'Convert a .docx document into a PDF to send',
    '.docx hujjatni yuborishga tayyor PDFga aylantiring',
    'Документ .docx в PDF для отправки',
  ],
  siteToolWordToPdfH1: ['Convert Word to PDF', 'Word faylni PDFga o‘tkazish', 'Конвертировать Word в PDF'],
  siteToolWordToPdfLead: [
    'Send a CV, an application or a report as a PDF that opens the same on every device. Upload a .docx file and download the PDF.',
    'Rezyume, ariza yoki hisobotni har qanday qurilmada bir xil ochiladigan PDF qilib yuboring. Word (.docx) faylni yuklang va PDFni yuklab oling.',
    'Отправьте резюме, заявление или отчёт в PDF, который одинаково открывается на любом устройстве. Загрузите файл .docx и скачайте PDF.',
  ],
  siteToolWordToPdfChip1: ['Accepts .docx files', '.docx fayllar uchun', 'Принимает файлы .docx'],
  siteToolWordToPdfChip2: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolWordToPdfChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolWordToPdfDropTitle: ['Add your Word file', 'Word faylingizni qo‘shing', 'Добавьте файл Word'],
  siteToolWordToPdfDropButton: ['Choose a Word file', 'Word fayl tanlash', 'Выбрать файл Word'],
  siteToolWordToPdfDropNote: [
    'One .docx file. Sign in with Telegram, email or Google to run the task.',
    'Bitta .docx fayl. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один файл .docx. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolWordToPdfHowToTitle: [
    'How to convert Word to PDF',
    'Wordni PDFga qanday aylantirish mumkin',
    'Как конвертировать Word в PDF',
  ],
  siteToolWordToPdfStep1Title: ['Upload the .docx', 'Faylni yuklang', 'Загрузите .docx'],
  siteToolWordToPdfStep1Text: [
    'Choose your document from your phone or computer.',
    'Hujjatingizni telefon yoki kompyuterdan tanlang.',
    'Выберите документ на телефоне или компьютере.',
  ],
  siteToolWordToPdfStep2Title: ['Let it convert', 'Biroz kuting', 'Дождитесь конвертации'],
  siteToolWordToPdfStep2Text: [
    'The pages are laid out and saved as a PDF.',
    'Sahifalar joylanadi va PDF qilib saqlanadi.',
    'Страницы раскладываются и сохраняются в PDF.',
  ],
  siteToolWordToPdfStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolWordToPdfStep3Text: [
    'Send it, print it or upload it to a portal.',
    'Uni yuboring, chop eting yoki portalga yuklang.',
    'Отправьте, распечатайте или загрузите на портал.',
  ],
  siteToolWordToPdfDetailsTitle: [
    'Only .docx, without macros',
    'Faqat .docx, makrossiz',
    'Только .docx и без макросов',
  ],
  siteToolWordToPdfDetailsBody: [
    'The tool accepts the modern .docx format; save an older .doc file as .docx first. Files with macros or external content are refused for safety. A font that isn’t available may be replaced with a similar one.',
    'Vosita zamonaviy .docx formatini qabul qiladi, eski .doc faylni avval .docx qilib saqlang. Makros yoki tashqi kontent bor fayllar xavfsizlik uchun qabul qilinmaydi. Bizda yo‘q shrift o‘xshashi bilan almashtirilishi mumkin.',
    'Инструмент принимает современный формат .docx; старый .doc сначала сохраните как .docx. Файлы с макросами или внешним содержимым отклоняются ради безопасности. Недоступный шрифт может замениться похожим.',
  ],
  siteToolWordToPdfTip1: [
    'Have an old .doc file? Open it in Word or Google Docs and save it as .docx.',
    'Eski .doc fayl bormi? Uni Word yoki Google Docsda ochib, .docx qilib saqlang.',
    'Есть старый файл .doc? Откройте его в Word или Google Docs и сохраните как .docx.',
  ],
  siteToolWordToPdfTip2: [
    'Need several documents in one file? Convert each one, then join them with Merge PDF.',
    'Bir nechta hujjat bitta faylda kerakmi? Har birini PDFga aylantiring, keyin «PDF birlashtirish» bilan bitta faylga jamlang.',
    'Нужно несколько документов в одном файле? Конвертируйте каждый, затем соедините в «Объединить PDF».',
  ],
  siteToolWordToPdfLimitNote: [
    'Each converted Word file is one file task.',
    'Har bir Word faylni aylantirish bitta fayl amali hisoblanadi.',
    'Каждый конвертированный файл Word — одна задача.',
  ],

  // ── powerpoint-to-pdf ──
  siteToolPowerpointToPdfName: ['PowerPoint to PDF', 'Taqdimotni PDFga aylantirish', 'PowerPoint в PDF'],
  siteToolPowerpointToPdfLine: [
    'Send slides as one PDF',
    'Slaydlarni bitta PDF qilib yuboring',
    'Слайды одним PDF-файлом',
  ],
  siteToolPowerpointToPdfDesc: [
    'Convert a .pptx deck into a PDF, slide by slide',
    '.pptx taqdimotni slaydma-slayd PDFga aylantiring',
    'Презентация .pptx в PDF, слайд за слайдом',
  ],
  siteToolPowerpointToPdfH1: [
    'Convert PowerPoint to PDF',
    'PowerPoint taqdimotni PDFga o‘tkazish',
    'Конвертировать презентацию PowerPoint в PDF',
  ],
  siteToolPowerpointToPdfLead: [
    'Share a presentation that opens anywhere, even without PowerPoint. Upload a .pptx file and get a PDF with one page per slide.',
    'Taqdimotni istalgan qurilmada, PowerPoint bo‘lmasa ham ochiladigan qilib ulashing. PowerPoint (.pptx) faylni yuklang va har bir slayd alohida sahifa bo‘lgan PDF oling.',
    'Поделитесь презентацией, которая откроется где угодно, даже без PowerPoint. Загрузите файл .pptx и получите PDF: страница на каждый слайд.',
  ],
  siteToolPowerpointToPdfChip1: ['Accepts .pptx files', '.pptx fayllar uchun', 'Принимает файлы .pptx'],
  siteToolPowerpointToPdfChip2: [
    'One page per slide',
    'Har slayd — bitta sahifa',
    'Страница на каждый слайд',
  ],
  siteToolPowerpointToPdfChip3: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolPowerpointToPdfDropTitle: [
    'Add your presentation',
    'Taqdimotingizni qo‘shing',
    'Добавьте презентацию',
  ],
  siteToolPowerpointToPdfDropButton: ['Choose a .pptx file', '.pptx fayl tanlash', 'Выбрать файл .pptx'],
  siteToolPowerpointToPdfDropNote: [
    'One .pptx file. Sign in with Telegram, email or Google to run the task.',
    'Bitta .pptx fayl. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один файл .pptx. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolPowerpointToPdfHowToTitle: [
    'How to convert PowerPoint to PDF',
    'Taqdimotni PDFga qanday aylantirish mumkin',
    'Как сохранить презентацию в PDF',
  ],
  siteToolPowerpointToPdfStep1Title: ['Upload the .pptx', 'Faylni yuklang', 'Загрузите .pptx'],
  siteToolPowerpointToPdfStep1Text: [
    'Choose the presentation you want to share.',
    'Ulashmoqchi bo‘lgan taqdimotni tanlang.',
    'Выберите презентацию, которой хотите поделиться.',
  ],
  siteToolPowerpointToPdfStep2Title: ['Let it convert', 'Biroz kuting', 'Дождитесь конвертации'],
  siteToolPowerpointToPdfStep2Text: [
    'Each slide is laid out as a PDF page.',
    'Har bir slayd PDFda alohida sahifa bo‘ladi.',
    'Каждый слайд становится страницей PDF.',
  ],
  siteToolPowerpointToPdfStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolPowerpointToPdfStep3Text: [
    'Send it to a teacher, a client or a group chat.',
    'Uni o‘qituvchiga, mijozga yoki guruh chatiga yuboring.',
    'Отправьте преподавателю, клиенту или в групповой чат.',
  ],
  siteToolPowerpointToPdfDetailsTitle: [
    'Easy to open, easy to print',
    'Ochish va chop etish oson',
    'Легко открыть и распечатать',
  ],
  siteToolPowerpointToPdfDetailsBody: [
    'A PDF looks the same on phones, laptops and printers. Animations and transitions don’t carry over, since each slide becomes a still page. Only .pptx is accepted; save an older .ppt as .pptx first.',
    'PDF telefonda, noutbukda va qog‘ozda bir xil ko‘rinadi. Animatsiya va slayd almashish effektlari saqlanmaydi, chunki har bir slayd harakatsiz sahifaga aylanadi. Faqat .pptx qabul qilinadi: eski .ppt faylni avval .pptx qilib saqlang.',
    'PDF одинаково выглядит на телефоне, ноутбуке и при печати. Анимации и переходы не переносятся: каждый слайд становится статичной страницей. Принимается только .pptx; старый .ppt сначала сохраните как .pptx.',
  ],
  siteToolPowerpointToPdfTip1: [
    'No presentation yet? Make one from a topic with AI slides, then send it as a PDF.',
    'Taqdimot hali yo‘qmi? AI yordamida mavzu bo‘yicha taqdimot tayyorlang va PDF qilib yuboring.',
    'Презентации ещё нет? Сделайте её по теме с помощью ИИ, а затем отправьте в PDF.',
  ],
  siteToolPowerpointToPdfTip2: [
    'Printing handouts? Convert to PDF first so slides don’t shift on another computer.',
    'Tarqatma material chop etmoqchimisiz? Boshqa kompyuterda slaydlar surilib ketmasligi uchun avval PDFga aylantiring.',
    'Печатаете раздаточные материалы? Сначала сохраните в PDF, чтобы слайды не съехали на другом компьютере.',
  ],
  siteToolPowerpointToPdfLimitNote: [
    'Each converted presentation is one file task.',
    'Har bir taqdimotni aylantirish bitta fayl amali hisoblanadi.',
    'Каждая конвертированная презентация — одна задача.',
  ],

  // ── pdf-to-word ──
  siteToolPdfToWordName: ['PDF to Word', 'PDFni Wordga aylantirish', 'PDF в Word'],
  siteToolPdfToWordLine: [
    'Get editable text from a PDF',
    'PDFdan tahrirlanadigan matn oling',
    'Редактируемый текст из PDF',
  ],
  siteToolPdfToWordDesc: [
    'Turn PDF text into an editable .docx file',
    'PDF matnini tahrirlanadigan .docx faylga aylantiring',
    'Текст PDF в редактируемый файл .docx',
  ],
  siteToolPdfToWordH1: ['Convert PDF to Word', 'PDFni Wordga o‘tkazish', 'Конвертировать PDF в Word'],
  siteToolPdfToWordLead: [
    'Need to reuse text from a PDF? Convert it to a Word file and edit it freely. The text comes over; the original layout does not.',
    'PDFdagi matndan qayta foydalanmoqchimisiz? Uni Word faylga aylantiring va bemalol tahrirlang. Matn ko‘chadi, sahifa ko‘rinishi esa saqlanmaydi.',
    'Нужно использовать текст из PDF? Переведите его в файл Word и редактируйте как угодно. Текст переносится, исходная вёрстка — нет.',
  ],
  siteToolPdfToWordChip1: ['Editable .docx result', 'Tahrirlanadigan .docx', 'Редактируемый .docx'],
  siteToolPdfToWordChip2: ['On the website only', 'Faqat saytda', 'Только на сайте'],
  siteToolPdfToWordChip3: ['Up to 1,000 pages', '1 000 sahifagacha', 'До 1000 страниц'],
  siteToolPdfToWordDropTitle: ['Add the PDF to convert', 'Aylantiriladigan PDF', 'PDF для конвертации'],
  siteToolPdfToWordDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolPdfToWordDropNote: [
    'One PDF with real, selectable text. Sign in with Telegram, email or Google to run the task.',
    'Haqiqiy, belgilab bo‘ladigan matnli bitta PDF. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF с настоящим, выделяемым текстом. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolPdfToWordHowToTitle: [
    'How to convert PDF to Word',
    'PDFni Wordga qanday aylantirish mumkin',
    'Как конвертировать PDF в Word',
  ],
  siteToolPdfToWordStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolPdfToWordStep1Text: [
    'Choose a PDF whose text you can select in a viewer.',
    'PDF ochadigan dasturda matnini belgilab bo‘ladigan faylni tanlang.',
    'Выберите PDF, текст которого можно выделить в просмотрщике.',
  ],
  siteToolPdfToWordStep2Title: ['Let it convert', 'Biroz kuting', 'Дождитесь конвертации'],
  siteToolPdfToWordStep2Text: [
    'The text is copied into a Word document, page by page.',
    'Matn sahifama-sahifa Word hujjatiga ko‘chiriladi.',
    'Текст переносится в документ Word страница за страницей.',
  ],
  siteToolPdfToWordStep3Title: ['Edit in Word', 'Wordda tahrirlang', 'Редактируйте в Word'],
  siteToolPdfToWordStep3Text: [
    'Open the .docx in Word or Google Docs and change what you need.',
    '.docx faylni Word yoki Google Docsda oching va keraklisini o‘zgartiring.',
    'Откройте .docx в Word или Google Docs и измените что нужно.',
  ],
  siteToolPdfToWordDetailsTitle: [
    'Text comes over, layout doesn’t',
    'Matn ko‘chadi, ko‘rinish saqlanmaydi',
    'Текст переносится, вёрстка — нет',
  ],
  siteToolPdfToWordDetailsBody: [
    'The result is a plain editable document: text flows in paragraphs, while columns, images and exact positions are not rebuilt. A scan holds pictures, not text, so run OCR first.',
    'Natija — oddiy tahrirlanadigan hujjat: matn xatboshilarga bo‘lingan holda keladi, ustunlar, rasmlar va elementlarning aniq joyi esa tiklanmaydi. Skanerlangan faylda matn emas, rasm bo‘ladi, shuning uchun avval uni OCRdan o‘tkazing.',
    'Результат — простой редактируемый документ: текст идёт абзацами, а колонки, изображения и точное расположение не восстанавливаются. В скане не текст, а картинки, поэтому сначала распознайте его.',
  ],
  siteToolPdfToWordTip1: [
    'Want to fix a typo and keep the look? Change the text directly in the PDF editor.',
    'Imlo xatosini tuzatib, ko‘rinishini saqlamoqchimisiz? Matnni to‘g‘ridan-to‘g‘ri PDF muharririda o‘zgartiring.',
    'Нужно исправить опечатку и сохранить вид? Измените текст прямо в редакторе PDF.',
  ],
  siteToolPdfToWordTip2: [
    'Need the tables as cells? PDF tables to Excel moves them into a sheet.',
    'Jadvallar kataklarga bo‘lingan holda kerakmi? «PDFni Excelga aylantirish» ularni Excel varag‘iga o‘tkazadi.',
    'Нужны таблицы в ячейках? «PDF в Excel» перенесёт их на лист.',
  ],
  siteToolPdfToWordLimitNote: [
    'Each converted PDF is one file task. On the website only.',
    'Har bir PDFni aylantirish bitta fayl amali hisoblanadi. Faqat saytda.',
    'Каждый конвертированный PDF — одна задача. Только на сайте.',
  ],

  // ── pdf-to-excel ──
  siteToolPdfToExcelName: ['PDF to Excel', 'PDFni Excelga aylantirish', 'PDF в Excel'],
  siteToolPdfToExcelLine: [
    'Move PDF tables into a sheet',
    'PDF jadvallarini Excelga ko‘chiring',
    'Таблицы из PDF в Excel',
  ],
  siteToolPdfToExcelDesc: [
    'Pull text-based tables into an .xlsx file',
    'Matnli jadvallarni .xlsx faylga o‘tkazing',
    'Текстовые таблицы — в файл .xlsx',
  ],
  siteToolPdfToExcelH1: [
    'Convert PDF to Excel',
    'PDF jadvallarini Excelga o‘tkazish',
    'Конвертировать PDF в Excel',
  ],
  siteToolPdfToExcelLead: [
    'Price lists, statements and reports in PDF become an Excel workbook, one sheet per table. Works with tables that hold real text, not scans.',
    'PDFdagi narxnoma, ko‘chirma va hisobotlar Excel faylga aylanadi: har bir jadval alohida varaqda. Skanerlangan emas, haqiqiy matnli jadvallar bilan ishlaydi.',
    'Прайс-листы, выписки и отчёты в PDF превращаются в книгу Excel: каждая таблица на своём листе. Работает с таблицами из настоящего текста, не со сканами.',
  ],
  siteToolPdfToExcelChip1: ['.xlsx workbook', '.xlsx fayl', 'Книга .xlsx'],
  siteToolPdfToExcelChip2: ['Text-based tables only', 'Faqat matnli jadvallar', 'Только текстовые таблицы'],
  siteToolPdfToExcelChip3: ['On the website only', 'Faqat saytda', 'Только на сайте'],
  siteToolPdfToExcelDropTitle: [
    'Add a PDF with tables',
    'Jadvalli PDFni qo‘shing',
    'Добавьте PDF с таблицами',
  ],
  siteToolPdfToExcelDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolPdfToExcelDropNote: [
    'One PDF whose table text you can select. Sign in with Telegram, email or Google to run it.',
    'Jadval matnini belgilab bo‘ladigan bitta PDF. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Один PDF, текст таблиц в котором выделяется. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolPdfToExcelHowToTitle: [
    'How to convert PDF to Excel',
    'PDFni Excelga qanday aylantirish mumkin',
    'Как перенести таблицу из PDF в Excel',
  ],
  siteToolPdfToExcelStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolPdfToExcelStep1Text: [
    'Choose a file whose tables you can select as text.',
    'Jadvallarini matn sifatida belgilab bo‘ladigan faylni tanlang.',
    'Выберите файл, таблицы в котором выделяются как текст.',
  ],
  siteToolPdfToExcelStep2Title: ['Tables are read', 'Jadvallar o‘qiladi', 'Таблицы считываются'],
  siteToolPdfToExcelStep2Text: [
    'Rows and columns go into cells, each table on its own sheet.',
    'Qator va ustunlar kataklarga tushadi, har jadval alohida varaqda.',
    'Строки и столбцы попадают в ячейки, каждая таблица — на своём листе.',
  ],
  siteToolPdfToExcelStep3Title: ['Check and download', 'Tekshiring va yuklab oling', 'Проверьте и скачайте'],
  siteToolPdfToExcelStep3Text: [
    'Open the .xlsx and review the cells before you use the numbers.',
    '.xlsx faylni oching va raqamlardan foydalanishdan oldin kataklarni tekshiring.',
    'Откройте .xlsx и проверьте ячейки, прежде чем работать с цифрами.',
  ],
  siteToolPdfToExcelDetailsTitle: [
    'Check the cells before you count',
    'Hisoblashdan oldin kataklarni tekshiring',
    'Проверьте ячейки перед расчётами',
  ],
  siteToolPdfToExcelDetailsBody: [
    'Each table gets a sheet named by page and table number. Text outside tables is left out, and cells come in as text, so convert numbers before you calculate. Scanned tables are pictures and can’t be read.',
    'Har bir jadval alohida varaqqa tushadi, varaq nomida sahifa va jadval raqami bo‘ladi. Jadvaldan tashqaridagi matn olinmaydi. Kataklar matn ko‘rinishida keladi, shuning uchun hisoblashdan oldin ularni son formatiga o‘tkazing. Skanerlangan jadval rasm bo‘lgani uchun o‘qilmaydi.',
    'Каждая таблица попадает на лист с номером страницы и таблицы. Текст вне таблиц не переносится, а ячейки приходят как текст — перед расчётами преобразуйте их в числа. Отсканированные таблицы — это картинки, их не прочитать.',
  ],
  siteToolPdfToExcelTip1: [
    'Need only one table from a long report? Extract its pages first to keep the workbook small.',
    'Uzun hisobotdan bitta jadval kerakmi? Excel fayl ixcham bo‘lishi uchun avval o‘sha sahifalarni ajratib oling.',
    'Нужна одна таблица из длинного отчёта? Сначала извлеките её страницы, чтобы книга была компактной.',
  ],
  siteToolPdfToExcelTip2: [
    'Need the paragraphs too? PDF to Word gives you the text as an editable document.',
    'Jadvaldan tashqari matn ham kerakmi? «PDFni Wordga aylantirish» matnni tahrirlanadigan hujjat qilib beradi.',
    'Нужен и обычный текст? «PDF в Word» даст его в редактируемом документе.',
  ],
  siteToolPdfToExcelLimitNote: [
    'If no readable tables are found, the task doesn’t count. On the website only.',
    'O‘qiladigan jadval topilmasa, fayl amali sarflanmaydi. Faqat saytda.',
    'Если таблиц не нашлось, задача не засчитывается. Только на сайте.',
  ],

  // ── ocr-pdf ──
  siteToolOcrPdfName: ['Extract text (OCR)', 'Rasmdan matn olish (OCR)', 'Распознать текст'],
  siteToolOcrPdfLine: [
    'Get text out of scans and photos',
    'Skaner va suratlardan matn oling',
    'Текст со сканов и фото',
  ],
  siteToolOcrPdfDesc: [
    'Recognise Uzbek, Russian and English text',
    'O‘zbek, rus va ingliz tilidagi matnni taniydi',
    'Узбекский, русский и английский текст',
  ],
  siteToolOcrPdfH1: [
    'Extract text from scans and images (OCR)',
    'Skaner va rasmdan matnni ajratib olish (OCR)',
    'Распознавание текста (OCR) из PDF и фото',
  ],
  siteToolOcrPdfLead: [
    'Turn a scanned PDF or a photo of a page into text you can copy, edit and search. Recognises Uzbek, Russian and English.',
    'Skanerlangan PDF yoki sahifa suratidagi matnni oling: uni nusxalash, tahrirlash va qidirish mumkin bo‘ladi. O‘zbek, rus va ingliz tilidagi matnni taniydi.',
    'Превратите скан PDF или фото страницы в текст, который можно копировать, править и искать. Распознаёт узбекский, русский и английский.',
  ],
  siteToolOcrPdfChip1: ['Uzbek, Russian, English', 'O‘zbek, rus, ingliz', 'Узбекский, русский, английский'],
  siteToolOcrPdfChip2: ['PDF, JPG, PNG, WEBP', 'PDF, JPG, PNG, WEBP', 'PDF, JPG, PNG, WEBP'],
  siteToolOcrPdfChip3: ['Text file as the result', 'Natija — matn fayli', 'Результат — текстовый файл'],
  siteToolOcrPdfDropTitle: ['Add a scan or photo', 'Skanerlangan fayl yoki surat qo‘shing', 'Добавьте скан или фото'],
  siteToolOcrPdfDropButton: ['Choose a file', 'Fayl tanlash', 'Выбрать файл'],
  siteToolOcrPdfDropNote: [
    'A scanned PDF or an image (JPG, PNG, WEBP). Sign in with Telegram, email or Google to run it.',
    'Skanerlangan PDF yoki rasm (JPG, PNG, WEBP). Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Скан PDF или изображение (JPG, PNG, WEBP). Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolOcrPdfHowToTitle: [
    'How to extract text from a scan',
    'Skanerdan matnni qanday ajratib olish mumkin',
    'Как распознать текст со скана',
  ],
  siteToolOcrPdfStep1Title: ['Upload the scan', 'Faylni yuklang', 'Загрузите скан'],
  siteToolOcrPdfStep1Text: [
    'A scanned PDF or a clear photo of a page.',
    'Skanerlangan PDF yoki sahifaning aniq surati.',
    'Скан PDF или чёткое фото страницы.',
  ],
  siteToolOcrPdfStep2Title: ['Choose the language', 'Tilni tanlang', 'Выберите язык'],
  siteToolOcrPdfStep2Text: [
    'Uzbek, Russian, English or a mix, so the letters are read correctly.',
    'Harflar to‘g‘ri o‘qilishi uchun o‘zbek, rus, ingliz yoki aralash tilni tanlang.',
    'Узбекский, русский, английский или их сочетание — чтобы буквы читались верно.',
  ],
  siteToolOcrPdfStep3Title: ['Download the text', 'Matnni yuklab oling', 'Скачайте текст'],
  siteToolOcrPdfStep3Text: [
    'Get a .txt file to paste into a document, a chat or a form.',
    'Hujjat, chat yoki formaga joylash uchun matnni .txt fayl qilib oling.',
    'Получите файл .txt, чтобы вставить текст в документ, чат или форму.',
  ],
  siteToolOcrPdfDetailsTitle: [
    'Text out, the scan stays a scan',
    'Matn olinadi, asl fayl o‘zgarmaydi',
    'Текст отдельно, скан как был',
  ],
  siteToolOcrPdfDetailsBody: [
    'OCR gives you the words as a separate text file. To keep the scanned look and still search and copy inside the PDF, use Make PDF searchable. Clear, straight, well-lit pages give the most accurate result.',
    'OCR matnni alohida fayl qilib beradi. Skanerlangan ko‘rinishni saqlagan holda PDF ichida qidirish va nusxalash kerak bo‘lsa, «Qidiriladigan PDF qilish»dan foydalaning. Sahifa qanchalik aniq, tekis va yorug‘ bo‘lsa, natija shunchalik to‘g‘ri chiqadi.',
    'Распознавание выдаёт слова отдельным текстовым файлом. Чтобы сохранить вид скана и искать прямо в PDF, используйте «PDF с распознаванием текста». Точнее всего распознаются чёткие, ровные и хорошо освещённые страницы.',
  ],
  siteToolOcrPdfTip1: [
    'Pick the exact language of the page. For a page in Russian and English, choose both.',
    'Sahifa tilini aniq tanlang. Sahifa rus va ingliz tilida bo‘lsa, ikkalasini belgilang.',
    'Выбирайте точный язык страницы. Если на ней русский и английский, отметьте оба.',
  ],
  siteToolOcrPdfTip2: [
    'Photographing a page? Hold the phone straight above it in good light.',
    'Sahifani suratga olyapsizmi? Telefonni yorug‘ joyda, sahifaning to‘g‘ri tepasida tuting.',
    'Фотографируете страницу? Держите телефон ровно над ней при хорошем свете.',
  ],
  siteToolOcrPdfLimitNote: [
    'Each recognised file is one file task. On the website only.',
    'Har bir fayldan matn olish bitta fayl amali hisoblanadi. Faqat saytda.',
    'Каждый распознанный файл — одна задача. Только на сайте.',
  ],

  // ── searchable-pdf ──
  siteToolSearchablePdfName: ['Make PDF searchable', 'Qidiriladigan PDF qilish', 'PDF с поиском по тексту'],
  siteToolSearchablePdfLine: [
    'Search and copy inside a scan',
    'Skanerlangan PDFda qidiring va nusxalang',
    'Поиск и копирование в скане',
  ],
  siteToolSearchablePdfDesc: [
    'Add a text layer, keep the scanned look',
    'Matn qatlami qo‘shiladi, ko‘rinishi o‘zgarmaydi',
    'Текстовый слой без изменения вида скана',
  ],
  siteToolSearchablePdfH1: [
    'Make scanned PDFs searchable',
    'Skanerlangan PDFni qidiriladigan qilish',
    'Сделать скан PDF с поиском по тексту',
  ],
  siteToolSearchablePdfLead: [
    'Make a scanned PDF work like a typed one: find words with search and copy lines, while the pages look as scanned. Uzbek, Russian and English.',
    'Skanerlangan PDF kompyuterda yozilgan hujjatdek ishlaydi: so‘zlarni qidirasiz, qatorlarni nusxalaysiz, sahifalar esa skanerlangan holicha qoladi. O‘zbek, rus va ingliz tilidagi matnni taniydi.',
    'Пусть скан PDF работает как набранный документ: ищите слова и копируйте строки, а страницы выглядят как в скане. Узбекский, русский и английский.',
  ],
  siteToolSearchablePdfChip1: ['Scanned look kept', 'Ko‘rinish saqlanadi', 'Вид скана сохраняется'],
  siteToolSearchablePdfChip2: [
    'Uzbek, Russian, English',
    'O‘zbek, rus, ingliz',
    'Узбекский, русский, английский',
  ],
  siteToolSearchablePdfChip3: ['On the website only', 'Faqat saytda', 'Только на сайте'],
  siteToolSearchablePdfDropTitle: ['Add a scanned PDF', 'Skanerlangan PDF', 'Добавьте скан PDF'],
  siteToolSearchablePdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolSearchablePdfDropNote: [
    'A scanned PDF up to 200 MB. Sign in with Telegram, email or Google to run the task.',
    'Skanerlangan PDF, 200 MBgacha. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'Скан PDF до 200 МБ. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolSearchablePdfHowToTitle: [
    'How to make a scanned PDF searchable',
    'Skanerlangan PDFni qanday qidiriladigan qilish mumkin',
    'Как сделать скан PDF с поиском',
  ],
  siteToolSearchablePdfStep1Title: ['Upload the scan', 'PDFni yuklang', 'Загрузите скан'],
  siteToolSearchablePdfStep1Text: [
    'Choose a PDF made with a scanner or from phone photos.',
    'Skanerda yoki telefon suratlaridan qilingan PDFni tanlang.',
    'Выберите PDF со сканера или из фото с телефона.',
  ],
  siteToolSearchablePdfStep2Title: ['Choose the language', 'Tilni tanlang', 'Выберите язык'],
  siteToolSearchablePdfStep2Text: [
    'Pick the language of the text so the letters are recognised correctly.',
    'Harflar to‘g‘ri tanilishi uchun matn tilini tanlang.',
    'Укажите язык текста, чтобы буквы распознались верно.',
  ],
  siteToolSearchablePdfStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolSearchablePdfStep3Text: [
    'Same pages, now with text you can search, select and copy.',
    'Sahifalar o‘sha-o‘sha, faqat endi matnni qidirish, belgilash va nusxalash mumkin.',
    'Те же страницы, но текст в них можно искать, выделять и копировать.',
  ],
  siteToolSearchablePdfDetailsTitle: [
    'Looks the same, works like text',
    'Ko‘rinishi o‘sha, ishlashi matnli hujjatdek',
    'Выглядит так же, работает как текст',
  ],
  siteToolSearchablePdfDetailsBody: [
    'The pages keep their scanned look, stamps and signatures included. An invisible text layer is added on top; how accurate it is depends on how clear the scan is.',
    'Sahifalar skanerlangan ko‘rinishini muhr va imzolari bilan birga saqlaydi. Ustiga ko‘rinmas matn qatlami qo‘shiladi, uning aniqligi skanerlangan nusxa sifatiga bog‘liq.',
    'Страницы сохраняют вид скана вместе с печатями и подписями. Поверх добавляется невидимый текстовый слой; его точность зависит от качества скана.',
  ],
  siteToolSearchablePdfTip1: [
    'Starting from phone photos? Make a PDF with JPG to PDF first, then make it searchable.',
    'Qo‘lingizda telefon suratlari bormi? Avval «Rasmni PDF qilish» bilan ulardan PDF tayyorlang, keyin uni qidiriladigan qiling.',
    'Начинаете с фото на телефоне? Сначала соберите PDF в «JPG в PDF», затем добавьте поиск.',
  ],
  siteToolSearchablePdfTip2: [
    'Only need the words? Extract text (OCR) gives you a plain text file.',
    'Faqat so‘zlar kerakmi? «Rasmdan matn olish (OCR)» oddiy matn faylini beradi.',
    'Нужны только слова? «Распознать текст» выдаст обычный текстовый файл.',
  ],
  siteToolSearchablePdfLimitNote: [
    'Each searchable PDF is one file task. On the website only.',
    'Har bir PDFni qidiriladigan qilish bitta fayl amali hisoblanadi. Faqat saytda.',
    'Каждый PDF с поиском — одна задача. Только на сайте.',
  ],

  // ── protect-pdf ──
  siteToolProtectPdfName: ['Protect PDF', 'PDFga parol qo‘yish', 'Поставить пароль на PDF'],
  siteToolProtectPdfLine: [
    'Lock a PDF with a password',
    'PDFni parol bilan qulflang',
    'Закройте PDF паролем',
  ],
  siteToolProtectPdfDesc: [
    'Add a password with AES-256 encryption',
    'AES-256 shifrlash bilan parol qo‘ying',
    'Пароль с шифрованием AES-256',
  ],
  siteToolProtectPdfH1: [
    'Protect a PDF with a password',
    'PDF faylni parol bilan himoyalash',
    'Защитить PDF паролем',
  ],
  siteToolProtectPdfLead: [
    'Send a contract, a bank statement or a passport scan so that only people with the password can open it. The file is encrypted with AES-256.',
    'Shartnoma, bank ko‘chirmasi yoki pasport nusxasini faqat parolni bilgan odam ocha oladigan qilib yuboring. Fayl AES-256 bilan shifrlanadi.',
    'Отправьте договор, банковскую выписку или скан паспорта так, чтобы открыть их могли только те, кто знает пароль. Файл шифруется по AES-256.',
  ],
  siteToolProtectPdfChip1: ['AES-256 encryption', 'AES-256 shifrlash', 'Шифрование AES-256'],
  siteToolProtectPdfChip2: ['Password to open', 'Ochish uchun parol', 'Пароль на открытие'],
  siteToolProtectPdfChip3: ['On the website only', 'Faqat saytda', 'Только на сайте'],
  siteToolProtectPdfDropTitle: ['Add the PDF to protect', 'Himoyalanadigan PDF', 'PDF для защиты'],
  siteToolProtectPdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolProtectPdfDropNote: [
    'One PDF up to 200 MB. Sign in with Telegram, email or Google, then set the password.',
    'Bitta PDF, 200 MBgacha. Telegram, email yoki Google orqali kiring, keyin parol qo‘ying.',
    'Один PDF до 200 МБ. Войдите через Telegram, почту или Google, затем задайте пароль.',
  ],
  siteToolProtectPdfHowToTitle: [
    'How to put a password on a PDF',
    'PDFga qanday parol qo‘yish mumkin',
    'Как поставить пароль на PDF',
  ],
  siteToolProtectPdfStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolProtectPdfStep1Text: [
    'Choose the document you want to keep private.',
    'Maxfiy saqlamoqchi bo‘lgan hujjatni tanlang.',
    'Выберите документ, который нужно закрыть.',
  ],
  siteToolProtectPdfStep2Title: ['Set a password', 'Parol qo‘ying', 'Задайте пароль'],
  siteToolProtectPdfStep2Text: [
    'Choose one you will remember, and note it somewhere safe.',
    'Esda qoladigan parol tanlang va uni xavfsiz joyga yozib qo‘ying.',
    'Выберите пароль, который запомните, и запишите его в надёжном месте.',
  ],
  siteToolProtectPdfStep3Title: ['Download and share', 'Yuklab oling va ulashing', 'Скачайте и отправьте'],
  siteToolProtectPdfStep3Text: [
    'Send the file, and give the password separately, by another channel.',
    'Faylni yuboring, parolni esa alohida, boshqa yo‘l bilan ayting.',
    'Отправьте файл, а пароль передайте отдельно, другим способом.',
  ],
  siteToolProtectPdfDetailsTitle: [
    'We can’t recover a lost password',
    'Unutilgan parolni tiklay olmaymiz',
    'Забытый пароль не восстановить',
  ],
  siteToolProtectPdfDetailsBody: [
    'If the password is forgotten, we cannot recover it or open the file for you. Keep the unprotected original until you are sure the password works. A protected PDF has to be unlocked before other tools can change it.',
    'Parol unutilsa, biz uni tiklay olmaymiz va faylni ochib bera olmaymiz. Parol ishlashiga ishonch hosil qilmaguningizcha parolsiz asl faylni o‘chirmang. Parol qo‘yilgan PDFni boshqa vositalarda o‘zgartirishdan oldin parolini olib tashlash kerak.',
    'Если пароль забыт, мы не сможем его восстановить или открыть файл. Храните незащищённый оригинал, пока не убедитесь, что пароль работает. Защищённый PDF перед обработкой другими инструментами нужно разблокировать.',
  ],
  siteToolProtectPdfTip1: [
    'Share the password by phone or in a different chat from the one with the file.',
    'Parolni telefonda yoki fayl yuborilgan chatdan boshqa chatda ayting.',
    'Сообщите пароль по телефону или в другом чате, не там, где файл.',
  ],
  siteToolProtectPdfTip2: [
    'Want a smaller file? Compress it with Compress PDF before adding the password.',
    'Fayl kichikroq bo‘lishi kerakmi? Parol qo‘yishdan oldin uni «PDF siqish» bilan siqing.',
    'Хотите файл поменьше? Сожмите его в «Сжать PDF» до установки пароля.',
  ],
  siteToolProtectPdfLimitNote: [
    'Each protected PDF is one file task. On the website only.',
    'Har bir PDFga parol qo‘yish bitta fayl amali hisoblanadi. Faqat saytda.',
    'Каждый защищённый PDF — одна задача. Только на сайте.',
  ],

  // ── unlock-pdf ──
  siteToolUnlockPdfName: ['Unlock PDF', 'PDF parolini olib tashlash', 'Снять пароль с PDF'],
  siteToolUnlockPdfLine: [
    'Remove a password you know',
    'Bilgan parolingizni olib tashlang',
    'Снимите известный вам пароль',
  ],
  siteToolUnlockPdfDesc: [
    'Save an open copy when you know the password',
    'Parolni bilsangiz, ochiq nusxasini saqlang',
    'Открытая копия, если вы знаете пароль',
  ],
  siteToolUnlockPdfH1: [
    'Unlock a PDF you have the password for',
    'PDF qulfini ochish (parol maʼlum bo‘lsa)',
    'Снять защиту с PDF, если вы знаете пароль',
  ],
  siteToolUnlockPdfLead: [
    'Tired of typing the password each time you open a statement? Enter it once and download a copy of the PDF that opens without it.',
    'Ko‘chirmani har ochganda parol terishdan charchadingizmi? Uni bir marta kiriting va parolsiz ochiladigan PDF nusxasini yuklab oling.',
    'Надоело вводить пароль при каждом открытии выписки? Введите его один раз и скачайте копию PDF, которая открывается без пароля.',
  ],
  siteToolUnlockPdfChip1: ['Current password needed', 'Joriy parol kerak', 'Нужен текущий пароль'],
  siteToolUnlockPdfChip2: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolUnlockPdfChip3: ['On the website only', 'Faqat saytda', 'Только на сайте'],
  siteToolUnlockPdfDropTitle: ['Add the locked PDF', 'Qulflangan PDFni qo‘shing', 'Добавьте защищённый PDF'],
  siteToolUnlockPdfDropButton: ['Choose a PDF', 'PDF tanlash', 'Выбрать PDF'],
  siteToolUnlockPdfDropNote: [
    'A password-protected PDF and its password. Sign in with Telegram, email or Google to run it.',
    'Parolli PDF va uning paroli. Boshlash uchun Telegram, email yoki Google orqali kiring.',
    'PDF с паролем и сам пароль. Для запуска войдите через Telegram, почту или Google.',
  ],
  siteToolUnlockPdfHowToTitle: [
    'How to remove a password from a PDF',
    'PDFdan parolni qanday olib tashlash mumkin',
    'Как снять пароль с PDF',
  ],
  siteToolUnlockPdfStep1Title: ['Upload the PDF', 'PDFni yuklang', 'Загрузите PDF'],
  siteToolUnlockPdfStep1Text: [
    'Choose the protected file.',
    'Himoyalangan faylni tanlang.',
    'Выберите защищённый файл.',
  ],
  siteToolUnlockPdfStep2Title: ['Enter its password', 'Parolni kiriting', 'Введите пароль'],
  siteToolUnlockPdfStep2Text: [
    'Type the password you use to open it today.',
    'Hozir faylni ochishda ishlatadigan parolni yozing.',
    'Введите пароль, которым открываете файл сейчас.',
  ],
  siteToolUnlockPdfStep3Title: [
    'Download the open copy',
    'Ochiq nusxani yuklab oling',
    'Скачайте открытую копию',
  ],
  siteToolUnlockPdfStep3Text: [
    'The new PDF opens without a password; the content is the same.',
    'Yangi PDF parolsiz ochiladi, mazmuni o‘zgarmaydi.',
    'Новый PDF открывается без пароля, содержимое то же.',
  ],
  siteToolUnlockPdfDetailsTitle: [
    'Only with the password you know',
    'Faqat siz bilgan parol bilan',
    'Только с известным паролем',
  ],
  siteToolUnlockPdfDetailsBody: [
    'This tool removes protection when you enter the right password. It does not guess, crack or bypass unknown passwords. If you have lost the password, ask the person or organisation that sent the file.',
    'Bu vosita to‘g‘ri parolni kiritganingizdagina himoyani olib tashlaydi. U nomaʼlum parollarni topmaydi, buzmaydi va chetlab o‘tmaydi. Parol yo‘qolgan bo‘lsa, faylni yuborgan odam yoki tashkilotdan so‘rang.',
    'Инструмент снимает защиту, только когда вы вводите верный пароль. Он не подбирает, не взламывает и не обходит неизвестные пароли. Если пароль потерян, обратитесь к тому, кто прислал файл.',
  ],
  siteToolUnlockPdfTip1: [
    'Unlock first if you want to merge, compress or edit the file: other tools can’t open locked PDFs.',
    'Faylni birlashtirish, siqish yoki tahrirlashdan oldin qulfdan chiqaring: boshqa vositalar qulflangan PDFni ocha olmaydi.',
    'Перед объединением, сжатием или правкой снимите пароль: другие инструменты не открывают защищённые PDF.',
  ],
  siteToolUnlockPdfTip2: [
    'Need to share it safely again? Add a new password with Protect PDF.',
    'Yana xavfsiz ulashish kerakmi? «PDFga parol qo‘yish» bilan yangi parol qo‘ying.',
    'Нужно снова отправить с защитой? Поставьте новый пароль в «Поставить пароль на PDF».',
  ],
  siteToolUnlockPdfLimitNote: [
    'Each unlocked PDF is one file task. On the website only.',
    'Har bir PDF parolini olib tashlash bitta fayl amali hisoblanadi. Faqat saytda.',
    'Каждый разблокированный PDF — одна задача. Только на сайте.',
  ],

  // ── sign-pdf (editor-backed) ──
  siteToolSignPdfName: ['Sign PDF', 'PDFga imzo qo‘yish', 'Подписать PDF'],
  siteToolSignPdfLine: [
    'Place your signature image',
    'Imzo rasmini joylashtiring',
    'Изображение подписи на PDF',
  ],
  siteToolSignPdfDesc: [
    'Add a picture of your signature in the editor',
    'Muharrirda imzongiz rasmini qo‘ying',
    'Изображение подписи в редакторе',
  ],
  siteToolSignPdfH1: ['Sign a PDF', 'PDF hujjatga imzo qo‘yish', 'Поставить подпись на PDF'],
  siteToolSignPdfLead: [
    'Put your signature on an application, an act or a letter without printing it. Add a picture of your signature in the PDF editor and download the file.',
    'Ariza, dalolatnoma yoki xatni chop etmasdan imzolang. PDF muharririda imzongiz rasmini joylashtiring va faylni yuklab oling.',
    'Подпишите заявление, акт или письмо без распечатки. Добавьте изображение своей подписи в редакторе PDF и скачайте файл.',
  ],
  siteToolSignPdfChip1: ['Signature as an image', 'Imzo rasmi', 'Подпись как изображение'],
  siteToolSignPdfChip2: ['Web and Telegram Mini App', 'Saytda va Telegramda', 'Сайт и Telegram Mini App'],
  siteToolSignPdfChip3: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolSignPdfDropTitle: ['Add the PDF to sign', 'Imzolanadigan PDF', 'PDF для подписи'],
  siteToolSignPdfDropButton: ['Open in the editor', 'Muharrirda ochish', 'Открыть в редакторе'],
  siteToolSignPdfDropNote: [
    'One PDF and a picture of your signature. Opens in the PDF editor after you sign in.',
    'Bitta PDF va imzongiz rasmi. Kirganingizdan keyin PDF muharririda ochiladi.',
    'Один PDF и изображение подписи. Откроется в редакторе PDF после входа.',
  ],
  siteToolSignPdfHowToTitle: ['How to sign a PDF', 'PDFga qanday imzo qo‘yish mumkin', 'Как подписать PDF'],
  siteToolSignPdfStep1Title: ['Open the PDF', 'PDFni oching', 'Откройте PDF'],
  siteToolSignPdfStep1Text: [
    'Upload the document to the PDF editor, on the web or in Telegram.',
    'Hujjatni saytda yoki Telegramda PDF muharririga yuklang.',
    'Загрузите документ в редактор PDF на сайте или в Telegram.',
  ],
  siteToolSignPdfStep2Title: ['Place the signature', 'Imzoni joylashtiring', 'Поставьте подпись'],
  siteToolSignPdfStep2Text: [
    'Add a picture of your signature, then move and resize it on the page.',
    'Imzongiz rasmini qo‘shing, so‘ng sahifada joyini va o‘lchamini moslang.',
    'Добавьте изображение подписи, затем передвиньте его и подберите размер.',
  ],
  siteToolSignPdfStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolSignPdfStep3Text: [
    'Save the signed file and send it on.',
    'Imzolangan faylni saqlang va yuboring.',
    'Сохраните подписанный файл и отправьте дальше.',
  ],
  siteToolSignPdfDetailsTitle: [
    'An image of a signature, not an e-signature',
    'Bu imzo rasmi, ERI emas',
    'Изображение подписи, а не ЭЦП',
  ],
  siteToolSignPdfDetailsBody: [
    'The editor places a picture of your handwritten signature on the page. It is not an electronic digital signature (ERI) and carries no certificate. Whether an image signature is accepted depends on who receives the document.',
    'Muharrir qo‘lda qo‘yilgan imzongiz rasmini sahifaga joylaydi. Bu elektron raqamli imzo (ERI) emas, unda sertifikat yo‘q. Imzo rasmini qabul qilish-qilmaslik hujjatni oluvchiga bog‘liq.',
    'Редактор размещает на странице изображение вашей собственноручной подписи. Это не электронная цифровая подпись (ЭЦП), и сертификата у неё нет. Примут ли такую подпись, решает получатель документа.',
  ],
  siteToolSignPdfTip1: [
    'Sign on clean white paper, take a sharp photo and use it as your signature picture.',
    'Toza oq qog‘ozga imzo chekib, aniq suratga oling va uni imzo rasmi sifatida ishlating.',
    'Распишитесь на чистом белом листе, сделайте чёткое фото и используйте его как изображение подписи.',
  ],
  siteToolSignPdfTip2: [
    'Signing a form? Fill in its fields in the same editor before you add the signature.',
    'Formani imzolayapsizmi? Imzodan oldin uning maydonlarini o‘sha muharrirda to‘ldiring.',
    'Подписываете форму? Заполните её поля в том же редакторе, прежде чем ставить подпись.',
  ],
  siteToolSignPdfEditorMoreTitle: [
    'More you can do in the editor',
    'Muharrirda yana nimalar qilish mumkin',
    'Что ещё умеет редактор',
  ],
  siteToolSignPdfEditorMoreBody: [
    'Add or change text, highlight lines, leave notes, insert or replace images and black out private details. Open the PDF editor to do it all in one file.',
    'Matn qo‘shing yoki o‘zgartiring, qatorlarni ajratib ko‘rsating, izoh qoldiring, rasm qo‘shing yoki almashtiring, maxfiy maʼlumotlarni yashiring. Hammasini bitta faylda qilish uchun PDF muharririni oching.',
    'Добавляйте и меняйте текст, выделяйте строки, оставляйте заметки, вставляйте и заменяйте изображения, скрывайте личные данные. Откройте редактор PDF, чтобы сделать всё в одном файле.',
  ],

  // ── fill-pdf-form (editor-backed) ──
  siteToolFillPdfFormName: ['Fill PDF form', 'PDF formani to‘ldirish', 'Заполнить PDF-форму'],
  siteToolFillPdfFormLine: ['Type into form fields', 'Forma maydonlariga yozing', 'Впишите данные в поля'],
  siteToolFillPdfFormDesc: [
    'Fill the fields of an interactive PDF form',
    'Interaktiv PDF forma maydonlarini to‘ldiring',
    'Поля интерактивной PDF-формы',
  ],
  siteToolFillPdfFormH1: [
    'Fill in a PDF form',
    'PDF ariza va formalarni to‘ldirish',
    'Заполнить PDF-документ онлайн',
  ],
  siteToolFillPdfFormLead: [
    'Fill in an application, a questionnaire or a bank form right in the PDF. Type into its fields and download the file; the fields stay editable.',
    'Ariza, anketa yoki bank formasini to‘g‘ridan-to‘g‘ri PDFda to‘ldiring. Maydonlarga yozing va faylni yuklab oling: maydonlarni keyin ham tahrirlash mumkin.',
    'Заполните заявление, анкету или банковскую форму прямо в PDF. Впишите данные в поля и скачайте файл — поля останутся редактируемыми.',
  ],
  siteToolFillPdfFormChip1: ['Fields stay editable', 'Maydonlar tahrirlanadi', 'Поля можно править'],
  siteToolFillPdfFormChip2: [
    'Web and Telegram Mini App',
    'Saytda va Telegramda',
    'Сайт и Telegram Mini App',
  ],
  siteToolFillPdfFormChip3: ['Up to 200 MB per file', 'Har bir fayl 200 MBgacha', 'До 200 МБ на файл'],
  siteToolFillPdfFormDropTitle: ['Add the PDF form', 'PDF formani qo‘shing', 'Добавьте PDF-форму'],
  siteToolFillPdfFormDropButton: ['Open in the editor', 'Muharrirda ochish', 'Открыть в редакторе'],
  siteToolFillPdfFormDropNote: [
    'A PDF with form fields. Opens in the PDF editor after you sign in with Telegram, email or Google.',
    'Maydonlari bor PDF. Telegram, email yoki Google orqali kirganingizdan keyin PDF muharririda ochiladi.',
    'PDF с полями формы. Откроется в редакторе после входа через Telegram, почту или Google.',
  ],
  siteToolFillPdfFormHowToTitle: [
    'How to fill in a PDF form',
    'PDF formani qanday to‘ldirish mumkin',
    'Как заполнить PDF-форму',
  ],
  siteToolFillPdfFormStep1Title: ['Open the form', 'Formani oching', 'Откройте форму'],
  siteToolFillPdfFormStep1Text: [
    'Upload the PDF to the editor, on the web or in Telegram.',
    'PDFni saytda yoki Telegramda muharrirga yuklang.',
    'Загрузите PDF в редактор на сайте или в Telegram.',
  ],
  siteToolFillPdfFormStep2Title: ['Fill in the fields', 'Maydonlarni to‘ldiring', 'Заполните поля'],
  siteToolFillPdfFormStep2Text: [
    'Type into the text boxes and tick the boxes the form provides.',
    'Matn maydonlariga yozing va formadagi katakchalarni belgilang.',
    'Впишите текст в поля и отметьте флажки, которые есть в форме.',
  ],
  siteToolFillPdfFormStep3Title: ['Download the PDF', 'PDFni yuklab oling', 'Скачайте PDF'],
  siteToolFillPdfFormStep3Text: [
    'Save the filled form; the answers can still be changed later.',
    'To‘ldirilgan formani saqlang, javoblarni keyin ham o‘zgartirish mumkin.',
    'Сохраните заполненную форму — ответы можно будет изменить позже.',
  ],
  siteToolFillPdfFormDetailsTitle: [
    'Works with real form fields',
    'Haqiqiy forma maydonlari bilan ishlaydi',
    'Для форм с настоящими полями',
  ],
  siteToolFillPdfFormDetailsBody: [
    'Interactive PDF forms have fields you can type into, and the editor fills those. A scanned or flat form has no fields; there you can type on top of the page with the editor’s text tool instead.',
    'Interaktiv PDF formalarda yozish mumkin bo‘lgan maydonlar bor, muharrir aynan ularni to‘ldiradi. Skanerlangan yoki oddiy formada maydon bo‘lmaydi: unda sahifa ustiga muharrirdagi «Matn qo‘shish» bilan yozasiz.',
    'В интерактивных PDF-формах есть поля для ввода, и редактор заполняет именно их. В скане или «плоской» форме полей нет — там можно печатать поверх страницы инструментом добавления текста.',
  ],
  siteToolFillPdfFormTip1: [
    'Form has no fields? Use Add text in the editor to type over the blank lines.',
    'Formada maydon yo‘qmi? Bo‘sh qatorlar ustiga muharrirdagi «Matn qo‘shish» bilan yozing.',
    'В форме нет полей? Печатайте поверх пустых строк инструментом «Добавить текст».',
  ],
  siteToolFillPdfFormTip2: [
    'Need your signature on it too? Place a signature image in the same editor.',
    'Imzo ham kerakmi? O‘sha muharrirda imzo rasmini joylashtiring.',
    'Нужна ещё и подпись? Поставьте изображение подписи в том же редакторе.',
  ],
  siteToolFillPdfFormEditorMoreTitle: [
    'More you can do in the editor',
    'Muharrirda yana nimalar qilish mumkin',
    'Что ещё умеет редактор',
  ],
  siteToolFillPdfFormEditorMoreBody: [
    'Add text where a form has no field, highlight, leave notes, place a signature image or black out private details. Open the PDF editor for everything else.',
    'Maydon yo‘q joyga matn qo‘shing, matnni ajratib ko‘rsating, izoh qoldiring, imzo rasmini qo‘ying yoki maxfiy maʼlumotlarni yashiring. Qolgan hammasi uchun PDF muharririni oching.',
    'Добавляйте текст там, где в форме нет поля, выделяйте, оставляйте заметки, ставьте изображение подписи или скрывайте личные данные. Для всего остального откройте редактор PDF.',
  ],
} as const

export type SiteKey = keyof typeof site
