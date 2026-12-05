/**
 * Copy for the /expo-2027 landing page (EXPO 2027 volunteer offer), in the
 * site's three languages. Prices here must match the offer agreed with the
 * owner: €250/month regular, 10% off for confirmed EXPO 2027 volunteers.
 */
import type { Locale } from "@/i18n/LanguageContext";

export const EXPO_OFFER = {
  regularPrice: 250,
  volunteerPrice: 225,
  discountPercent: 10,
  currency: "€",
};

export type VolunteerStatus = "selected" | "applied" | "planning";

export interface ExpoVolunteerCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  priceNote: string;
  regularLabel: string;
  ctaPrimary: string;
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  factsTitle: string;
  facts: { label: string; value: string }[];
  commuteNote: string;
  stepsTitle: string;
  steps: string[];
  formTitle: string;
  formSubtitle: string;
  form: {
    name: string;
    email: string;
    phone: string;
    country: string;
    arrival: string;
    departure: string;
    status: string;
    statusOptions: Record<VolunteerStatus, string>;
    note: string;
    notePlaceholder: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
  };
  faqTitle: string;
  faq: { q: string; a: string }[];
  blogLink: string;
}

const sr: ExpoVolunteerCopy = {
  eyebrow: "EXPO 2027 · Volonteri",
  title: "Smeštaj za EXPO 2027 volontere u Beogradu",
  subtitle:
    "Volontiraš na EXPO 2027 (15. maj – 15. avgust 2027)? U BJ Residence dobijaš svoju kabinu, miran prostor za odmor posle smene i 10% popusta na mesečnu cenu.",
  priceLabel: "mesečno za volontere",
  priceNote: "Sve uključeno: režije (struja, voda), internet i održavanje zajedničkih prostorija.",
  regularLabel: "redovna cena",
  ctaPrimary: "Pošalji upit",
  benefitsTitle: "Šta dobijaš kao EXPO volonter",
  benefits: [
    { title: "10% popusta", text: "225 € mesečno umesto 250 € za potvrđene EXPO 2027 volontere — bez skrivenih troškova." },
    { title: "Svoja kabina", text: "Privatni prostor za spavanje, uz zajedničku kuhinju, kupatilo i dnevni boravak." },
    { title: "Useljenje prema rasporedu", text: "Datum useljenja dogovaramo prema tvom rasporedu volontiranja, ne obrnuto." },
    { title: "Prijava boravka", text: "Prijavu boravka (obavezna za strane državljane) sređujemo mi, kao i za sve goste." },
    { title: "Pomoć oko prevoza", text: "Kad se objave konačne EXPO linije, pomažemo ti da isplaniraš najbrži put do lokacije." },
    { title: "Mir za odmor", text: "Mali objekat sa samo 4 kabine i tišinom posle 22 časa — odmor posle duge smene." },
  ],
  factsTitle: "EXPO 2027 ukratko",
  facts: [
    { label: "Trajanje", value: "15. maj – 15. avgust 2027 (93 dana)" },
    { label: "Lokacija", value: "Surčin, kod aerodroma Nikola Tesla" },
    { label: "Volonteri", value: "Minimum 15 dana angažmana, od 18 godina" },
    { label: "BJ Residence", value: "Braće Jerković 112g, Voždovac" },
  ],
  commuteNote:
    "Iskreno: EXPO lokacija je na suprotnoj strani grada, pa računaj na duži put u jednom smeru. Grad planira posebne autobuske linije i novu prugu do EXPO-a — konačne redove vožnje proveri na zvaničnom sajtu EXPO 2027.",
  stepsTitle: "Kako funkcioniše",
  steps: [
    "Pošalji upit preko formulara ispod — besplatno je i ne obavezuje te.",
    "Javljamo ti se direktno sa dostupnošću za tvoj period.",
    "Kad dobiješ potvrdu volontiranja, pokažeš je pri useljenju i važi ti cena od 225 €.",
  ],
  formTitle: "Upit za smeštaj tokom EXPO 2027",
  formSubtitle: "Popuni osnovne podatke — javljamo ti se u najkraćem roku.",
  form: {
    name: "Ime i prezime",
    email: "Email",
    phone: "Telefon / WhatsApp",
    country: "Država / grad iz kog dolaziš",
    arrival: "Željeni datum useljenja",
    departure: "Okvirni datum iseljenja",
    status: "Status volontiranja",
    statusOptions: {
      selected: "Izabran/a sam za volontera",
      applied: "Prijavio/la sam se, čekam odgovor",
      planning: "Planiram da se prijavim",
    },
    note: "Napomena",
    notePlaceholder: "Npr. smene, broj osoba, pitanja...",
    submit: "Pošalji upit",
    sending: "Slanje...",
    success: "Hvala! Upit je stigao — javljamo ti se uskoro.",
    error: "Nešto nije u redu, pokušaj ponovo ili nam piši na WhatsApp.",
  },
  faqTitle: "Česta pitanja",
  faq: [
    {
      q: "Ko ima pravo na popust?",
      a: "Volonteri EXPO 2027 (Expo Playmakers). Pri useljenju pokažeš potvrdu da si izabran/a za volontera i važi ti cena od 225 € mesečno umesto 250 €.",
    },
    {
      q: "Da li obezbeđuje EXPO smeštaj volonterima?",
      a: "U zvaničnim objavama EXPO 2027 nismo našli da je smeštaj obezbeđen za volontere, pa se većina volontera koji ne žive u Beogradu snalazi sama. Proveri svoje uslove volontiranja kod organizatora.",
    },
    {
      q: "Mogu li da se prijavim pre nego što dobijem potvrdu?",
      a: "Možeš. Pošalji upit već sada da bismo znali za tvoj period — popust važi kad pokažeš potvrdu volontiranja.",
    },
    {
      q: "Šta je uključeno u cenu?",
      a: "Kabina, režije (struja, voda), internet i održavanje zajedničkih prostorija. Nema dodatnih računa na kraju meseca.",
    },
  ],
  blogLink: "Pročitaj ceo vodič o smeštaju za EXPO volontere (engleski)",
};

const en: ExpoVolunteerCopy = {
  eyebrow: "EXPO 2027 · Volunteers",
  title: "Accommodation for EXPO 2027 volunteers in Belgrade",
  subtitle:
    "Volunteering at EXPO 2027 (15 May – 15 August 2027)? At BJ Residence you get your own cabin, a quiet place to rest after your shifts and 10% off the monthly price.",
  priceLabel: "per month for volunteers",
  priceNote: "All-inclusive: utilities (electricity, water), internet and cleaning of the shared areas.",
  regularLabel: "regular price",
  ctaPrimary: "Send an inquiry",
  benefitsTitle: "What you get as an EXPO volunteer",
  benefits: [
    { title: "10% off", text: "€225 a month instead of €250 for confirmed EXPO 2027 volunteers — no hidden costs." },
    { title: "Your own cabin", text: "A private sleeping space, with a shared kitchen, bathroom and living room." },
    { title: "Move in around your schedule", text: "We set your move-in date around your volunteering schedule, not the other way round." },
    { title: "Residence registration", text: "We handle the police registration of your stay (mandatory for foreign nationals), as for every guest." },
    { title: "Help with getting there", text: "Once the final EXPO lines are published, we help you plan the quickest route to the site." },
    { title: "Quiet to recover", text: "A small place with just 4 cabins and quiet hours after 10 pm — real rest after a long shift." },
  ],
  factsTitle: "EXPO 2027 at a glance",
  facts: [
    { label: "Dates", value: "15 May – 15 August 2027 (93 days)" },
    { label: "Site", value: "Surčin, next to Nikola Tesla Airport" },
    { label: "Volunteers", value: "At least 15 days of commitment, aged 18+" },
    { label: "BJ Residence", value: "Braće Jerković 112g, Voždovac" },
  ],
  commuteNote:
    "To be upfront: the EXPO site is on the opposite side of the city, so expect a longer one-way commute. The city is planning dedicated bus lines and a new rail link to EXPO — check the final timetables on the official EXPO 2027 website.",
  stepsTitle: "How it works",
  steps: [
    "Send an inquiry with the form below — it's free and doesn't commit you to anything.",
    "We get back to you directly with availability for your dates.",
    "Once you have your volunteer confirmation, show it when you move in and you pay €225 a month.",
  ],
  formTitle: "Accommodation inquiry for EXPO 2027",
  formSubtitle: "Fill in the basics — we'll get back to you as soon as possible.",
  form: {
    name: "Full name",
    email: "Email",
    phone: "Phone / WhatsApp",
    country: "Country / city you're coming from",
    arrival: "Preferred move-in date",
    departure: "Approximate move-out date",
    status: "Volunteer status",
    statusOptions: {
      selected: "I've been selected as a volunteer",
      applied: "I've applied and I'm waiting",
      planning: "I'm planning to apply",
    },
    note: "Note",
    notePlaceholder: "E.g. shifts, number of people, questions...",
    submit: "Send inquiry",
    sending: "Sending...",
    success: "Thank you! Your inquiry is in — we'll be in touch soon.",
    error: "Something went wrong — please try again or message us on WhatsApp.",
  },
  faqTitle: "Frequently asked questions",
  faq: [
    {
      q: "Who gets the discount?",
      a: "EXPO 2027 volunteers (Expo Playmakers). Show your volunteer confirmation when you move in and you pay €225 a month instead of €250.",
    },
    {
      q: "Does EXPO provide accommodation for volunteers?",
      a: "We haven't found any official EXPO 2027 announcement saying volunteers get accommodation, so most volunteers who don't live in Belgrade arrange their own. Check your own volunteer terms with the organiser.",
    },
    {
      q: "Can I inquire before I'm confirmed?",
      a: "Yes. Send an inquiry now so we know your dates — the discount applies once you show your volunteer confirmation.",
    },
    {
      q: "What does the price include?",
      a: "Your cabin, utilities (electricity, water), internet and cleaning of the shared areas. No extra bills at the end of the month.",
    },
  ],
  blogLink: "Read the full guide to EXPO volunteer accommodation",
};

const ru: ExpoVolunteerCopy = {
  eyebrow: "EXPO 2027 · Волонтёры",
  title: "Жильё для волонтёров EXPO 2027 в Белграде",
  subtitle:
    "Вы волонтёр EXPO 2027 (15 мая – 15 августа 2027)? В BJ Residence у вас будет своя кабина, тихое место для отдыха после смены и скидка 10% на месячную цену.",
  priceLabel: "в месяц для волонтёров",
  priceNote: "Всё включено: коммунальные услуги (электричество, вода), интернет и уборка общих зон.",
  regularLabel: "обычная цена",
  ctaPrimary: "Отправить запрос",
  benefitsTitle: "Что вы получаете как волонтёр EXPO",
  benefits: [
    { title: "Скидка 10%", text: "225 € в месяц вместо 250 € для подтверждённых волонтёров EXPO 2027 — без скрытых платежей." },
    { title: "Своя кабина", text: "Личное спальное место, общая кухня, ванная и гостиная." },
    { title: "Заселение по вашему графику", text: "Дату заселения согласуем с вашим графиком волонтёрства." },
    { title: "Регистрация проживания", text: "Регистрацию проживания (обязательна для иностранцев) оформляем мы, как и для всех гостей." },
    { title: "Помощь с дорогой", text: "Когда будут объявлены окончательные маршруты EXPO, поможем спланировать самый быстрый путь." },
    { title: "Тишина для отдыха", text: "Небольшой дом всего на 4 кабины, тишина после 22:00 — настоящий отдых после длинной смены." },
  ],
  factsTitle: "EXPO 2027 коротко",
  facts: [
    { label: "Даты", value: "15 мая – 15 августа 2027 (93 дня)" },
    { label: "Место", value: "Сурчин, рядом с аэропортом Никола Тесла" },
    { label: "Волонтёры", value: "Минимум 15 дней, с 18 лет" },
    { label: "BJ Residence", value: "Braće Jerković 112g, Вождовац" },
  ],
  commuteNote:
    "Честно: площадка EXPO находится на другом конце города, поэтому дорога в одну сторону будет дольше. Город планирует отдельные автобусные линии и новую железную дорогу до EXPO — окончательное расписание смотрите на официальном сайте EXPO 2027.",
  stepsTitle: "Как это работает",
  steps: [
    "Отправьте запрос через форму ниже — это бесплатно и ни к чему не обязывает.",
    "Мы свяжемся с вами напрямую и сообщим о свободных местах на ваши даты.",
    "Когда получите подтверждение волонтёрства, покажите его при заселении — и цена составит 225 €.",
  ],
  formTitle: "Запрос на жильё во время EXPO 2027",
  formSubtitle: "Заполните основные данные — мы ответим как можно скорее.",
  form: {
    name: "Имя и фамилия",
    email: "Email",
    phone: "Телефон / WhatsApp",
    country: "Страна / город, откуда вы приезжаете",
    arrival: "Желаемая дата заселения",
    departure: "Примерная дата выезда",
    status: "Статус волонтёрства",
    statusOptions: {
      selected: "Меня выбрали волонтёром",
      applied: "Я подал(а) заявку и жду ответа",
      planning: "Планирую подать заявку",
    },
    note: "Комментарий",
    notePlaceholder: "Например, смены, количество человек, вопросы...",
    submit: "Отправить запрос",
    sending: "Отправка...",
    success: "Спасибо! Запрос получен — скоро свяжемся с вами.",
    error: "Что-то пошло не так — попробуйте ещё раз или напишите нам в WhatsApp.",
  },
  faqTitle: "Частые вопросы",
  faq: [
    {
      q: "Кому положена скидка?",
      a: "Волонтёрам EXPO 2027 (Expo Playmakers). Покажите подтверждение при заселении — и цена составит 225 € в месяц вместо 250 €.",
    },
    {
      q: "Предоставляет ли EXPO жильё волонтёрам?",
      a: "В официальных объявлениях EXPO 2027 мы не нашли, что волонтёрам предоставляется жильё, поэтому большинство иногородних волонтёров ищут его сами. Уточните свои условия у организатора.",
    },
    {
      q: "Можно ли отправить запрос до подтверждения?",
      a: "Да. Отправьте запрос уже сейчас, чтобы мы знали ваши даты — скидка действует, когда вы покажете подтверждение.",
    },
    {
      q: "Что входит в цену?",
      a: "Кабина, коммунальные услуги (электричество, вода), интернет и уборка общих зон. Никаких дополнительных счетов в конце месяца.",
    },
  ],
  blogLink: "Подробный гид по жилью для волонтёров EXPO (на английском)",
};

export const EXPO_VOLUNTEER_COPY: Record<Locale, ExpoVolunteerCopy> = { sr, en, ru };
