"use client";

import Image from "next/image";
import Script from "next/script";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import heroImage from "./combs-scissors-copy-space.jpg";

type LeadFormState = {
  name: string;
  phone: string;
  service: string;
  time: string;
  contact: string;
};

const initialForm: LeadFormState = {
  name: "",
  phone: "",
  service: "",
  time: "",
  contact: "phone",
};

const SERVICES = [
  { name: "Женская стрижка", price: "от 900 ₽", time: "40-60 мин", tag: "Популярно" },
  { name: "Мужская стрижка", price: "от 600 ₽", time: "25-35 мин", tag: "Классика" },
  { name: "Детская стрижка", price: "от 500 ₽", time: "20-30 мин", tag: "Дети" },
  { name: "Окрашивание корней", price: "от 1 900 ₽", time: "60-90 мин", tag: "Цвет" },
  { name: "Укладка", price: "от 700 ₽", time: "30-40 мин", tag: "Уход" },
  { name: "Вечерняя прическа", price: "от 1 500 ₽", time: "50-70 мин", tag: "Событие" },
];

const BENEFITS = [
  "Работаем по записи и принимаем вовремя, без очередей.",
  "Стерилизация инструментов после каждого гостя.",
  "Перед началом проговариваем итоговую стоимость услуги.",
  "Если нужно, корректируем стрижку бесплатно в течение 5 дней.",
];

const REVIEWS = [
  {
    author: "Марина К.",
    service: "Женская стрижка и укладка",
    text: "Пришла без четкого запроса, мастер помогла подобрать форму под тип лица. Результат аккуратный, укладка держалась весь день.",
  },
  {
    author: "Игорь Л.",
    service: "Мужская стрижка",
    text: "Подстригли быстро и без суеты. По времени уложились, как и обещали, поэтому успел обратно на работу.",
  },
  {
    author: "Анна П.",
    service: "Окрашивание корней",
    text: "Цвет попали точно в тон, до процедуры сразу назвали цену. Понравилось отношение и внимательность.",
  },
];

const FAQ = [
  {
    q: "Сколько ждать подтверждения записи?",
    a: "Обычно администратор связывается в течение 5-10 минут в рабочее время.",
  },
  {
    q: "Можно ли записаться на сегодня?",
    a: "Да, если есть свободные окна. Быстрее всего проверить по телефону или в WhatsApp.",
  },
  {
    q: "Как понять итоговую цену?",
    a: "На сайте указаны стартовые цены. Точную сумму мастер озвучит до начала работы.",
  },
  {
    q: "Что если опаздываю?",
    a: "Предупредите нас звонком. Если есть возможность, подвинем окно без потери записи.",
  },
];

export default function Home() {
  const [form, setForm] = useState<LeadFormState>(initialForm);
  const [formError, setFormError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalMounted, setIsModalMounted] = useState(false);

  const phone = "+7 (999) 123-45-67";
  const phoneHref = "tel:+79991234567";
  const whatsappHref = "https://wa.me/79991234567";

  const trackEvent = useCallback((eventName: string, payload: Record<string, string> = {}) => {
    if (typeof window === "undefined") return;
    const eventPayload = { event: eventName, ...payload };
    const dataLayer = (window as Window & { dataLayer?: Array<Record<string, string>> }).dataLayer;
    if (Array.isArray(dataLayer)) {
      dataLayer.push(eventPayload);
      return;
    }
    // Fallback for projects without analytics wiring yet.
    console.info("[analytics-event]", eventPayload);
  }, []);

  const organizationSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      name: "Парикмахерская У Дома",
      url: "https://salon-u-doma.ru/",
      telephone: "+7-999-123-45-67",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Солнечная, 14",
        addressCountry: "RU",
      },
      openingHours: "Mo-Su 09:00-21:00",
      priceRange: "₽₽",
    }),
    [],
  );

  const faqSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    }),
    [],
  );

  const onChange = (field: keyof LeadFormState, value: string) => {
    if (field === "phone") {
      const cleaned = value.replace(/[^\d+()\-\s]/g, "");
      setForm((prev) => ({ ...prev, [field]: cleaned }));
      return;
    }
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.service || !form.time.trim()) {
      return "Заполните имя, телефон, услугу и желаемое время.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      return "Укажите корректный номер телефона.";
    }
    return "";
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }
    setFormError("");
    const message = [
      "Здравствуйте! Хочу записаться в парикмахерскую.",
      `Имя: ${form.name}`,
      `Телефон: ${form.phone}`,
      `Услуга: ${form.service}`,
      `Удобное время: ${form.time}`,
      `Предпочтительный канал: ${form.contact}`,
    ].join("\n");
    const waLink = `${whatsappHref}?text=${encodeURIComponent(message)}`;
    if (typeof window !== "undefined") {
      trackEvent("lead_submit_whatsapp", { service: form.service || "not_selected" });
      window.open(waLink, "_blank", "noopener,noreferrer");
    }
    setForm(initialForm);
    setIsModalOpen(false);
  };

  const openLeadModal = (serviceName?: string) => {
    setFormError("");
    if (serviceName) {
      setForm((prev) => ({ ...prev, service: serviceName }));
    }
    setIsModalMounted(true);
    requestAnimationFrame(() => {
      setIsModalOpen(true);
    });
    trackEvent("lead_modal_open", { source: serviceName ? "service_card" : "cta", service: serviceName ?? "none" });
  };

  const closeLeadModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen) return;
    if (!isModalMounted) return;
    const timer = setTimeout(() => {
      setIsModalMounted(false);
    }, 220);
    return () => clearTimeout(timer);
  }, [isModalOpen, isModalMounted]);

  useEffect(() => {
    if (!isModalMounted) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLeadModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalMounted]);

  const renderLeadForm = (isDark = false) => (
    // Keep high contrast for inputs/labels in both light and dark containers.
    <form
      onSubmit={onSubmit}
      noValidate
      className={`mx-auto grid w-full max-w-4xl gap-3 rounded-2xl p-5 shadow-sm ring-1 md:grid-cols-2 ${
        isDark ? "bg-neutral-800 ring-neutral-700" : "bg-white ring-neutral-200"
      }`}
    >
      <label className={`text-sm font-medium ${isDark ? "text-neutral-100" : "text-neutral-700"}`}>
        Имя
        <input
          type="text"
          autoComplete="name"
          className={`mt-1 h-11 w-full rounded-lg border px-3 text-sm transition ${
            isDark
              ? "border-neutral-500 bg-neutral-950 text-white placeholder:text-neutral-400"
              : "border-neutral-400 bg-white text-neutral-950 placeholder:text-neutral-500"
          }`}
          value={form.name}
          aria-invalid={Boolean(formError) && !form.name.trim()}
          onChange={(event) => onChange("name", event.target.value)}
          placeholder="Как к вам обращаться"
        />
      </label>
      <label className={`text-sm font-medium ${isDark ? "text-neutral-100" : "text-neutral-700"}`}>
        Телефон
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={`mt-1 h-11 w-full rounded-lg border px-3 text-sm transition ${
            isDark
              ? "border-neutral-500 bg-neutral-950 text-white placeholder:text-neutral-400"
              : "border-neutral-400 bg-white text-neutral-950 placeholder:text-neutral-500"
          }`}
          value={form.phone}
          aria-invalid={Boolean(formError) && form.phone.replace(/\D/g, "").length < 10}
          onChange={(event) => onChange("phone", event.target.value)}
          placeholder="+7 (___) ___-__-__"
        />
      </label>
      <label className={`text-sm font-medium ${isDark ? "text-neutral-100" : "text-neutral-700"}`}>
        Услуга
        <select
          className={`mt-1 h-11 w-full rounded-lg border px-3 text-sm transition ${
            isDark ? "border-neutral-500 bg-neutral-950 text-white" : "border-neutral-400 bg-white text-neutral-950"
          }`}
          value={form.service}
          aria-invalid={Boolean(formError) && !form.service}
          onChange={(event) => onChange("service", event.target.value)}
        >
          <option value="">Выберите услугу</option>
          {SERVICES.map((service) => (
            <option key={service.name} value={service.name}>
              {service.name}
            </option>
          ))}
        </select>
      </label>
      <label className={`text-sm font-medium ${isDark ? "text-neutral-100" : "text-neutral-700"}`}>
        Удобное время
        <input
          type="text"
          className={`mt-1 h-11 w-full rounded-lg border px-3 text-sm transition ${
            isDark
              ? "border-neutral-500 bg-neutral-950 text-white placeholder:text-neutral-400"
              : "border-neutral-400 bg-white text-neutral-950 placeholder:text-neutral-500"
          }`}
          value={form.time}
          aria-invalid={Boolean(formError) && !form.time.trim()}
          onChange={(event) => onChange("time", event.target.value)}
          placeholder="Например: сегодня после 18:00"
        />
      </label>
      <label className={`text-sm font-medium md:col-span-2 ${isDark ? "text-neutral-100" : "text-neutral-700"}`}>
        Как с вами связаться
        <select
          className={`mt-1 h-11 w-full rounded-lg border px-3 text-sm transition ${
            isDark ? "border-neutral-500 bg-neutral-950 text-white" : "border-neutral-400 bg-white text-neutral-950"
          }`}
          value={form.contact}
          onChange={(event) => onChange("contact", event.target.value)}
        >
          <option value="phone">Звонок</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="telegram">Telegram</option>
        </select>
      </label>
      {formError ? (
        <p role="alert" className={`text-sm font-medium md:col-span-2 ${isDark ? "text-red-300" : "text-red-700"}`}>
          {formError}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2 md:col-span-2">
        <button
          type="submit"
          className="h-11 rounded-full bg-red-700 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-red-800"
        >
          Отправить в WhatsApp
        </button>
        <a
          href={phoneHref}
          className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
            isDark ? "border-neutral-400 bg-neutral-950/60 text-white hover:bg-neutral-800" : "border-neutral-400 text-neutral-900 hover:bg-neutral-100"
          }`}
        >
          Позвонить
        </a>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f2f2f5] via-[#f4f2ef] to-[#efe9e3] pb-24 text-neutral-900 md:pb-0">
      <Script id="schema-organization" type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </Script>
      <Script id="schema-faq" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>
      <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">Salon</div>
            <p className="text-sm font-semibold md:text-base">Парикмахерская У Дома</p>
          </div>
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="inline-flex h-10 items-center justify-center rounded-full bg-red-700 px-5 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            Оставить заявку
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-8 md:gap-12 md:py-10">
        <section
          className="relative grid items-center gap-7 overflow-hidden rounded-3xl px-6 py-8 text-white md:grid-cols-[1.1fr_0.9fr] md:px-9 md:py-10"
        >
          <Image
            src={heroImage}
            alt="Инструменты парикмахера"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-neutral-950/52" />
          <div className="relative space-y-4 text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">Локальная парикмахерская</p>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">Аккуратные стрижки и окрашивание без долгого ожидания</h1>
            <p className="mx-auto max-w-xl text-sm text-white/90 md:mx-0 md:text-base">
              Подберем образ, озвучим цену до начала работы и запишем на удобное время. Отвечаем на заявки в течение 10 минут.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1 md:justify-start">
              <button
                type="button"
                onClick={() => openLeadModal()}
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-bold text-red-900 transition hover:bg-red-50"
              >
                Оставить заявку
              </button>
              <a
                href={phoneHref}
                onClick={() => trackEvent("cta_phone_click", { source: "hero" })}
                className="inline-flex h-11 items-center justify-center rounded-full border border-white px-5 text-sm font-bold text-white transition hover:bg-white/15"
              >
                Позвонить
              </a>
              <a
                href={whatsappHref}
                onClick={() => trackEvent("cta_whatsapp_click", { source: "hero" })}
                className="inline-flex h-11 items-center justify-center rounded-full border border-white px-5 text-sm font-bold text-white transition hover:bg-white/15"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="relative grid gap-3 text-center">
            {[
              ["4.9 / 5", "Рейтинг на картах"],
              ["300+", "Честных отзывов"],
              ["8 лет", "Работаем в районе"],
            ].map(([value, label]) => (
              <div key={value} className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-2xl font-extrabold">{value}</p>
                <p className="text-sm text-white/85">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-3 rounded-2xl bg-[#f8f6f3] p-4 text-center shadow-sm ring-1 ring-neutral-300/70 md:grid-cols-4">
          {["Стерильные инструменты", "Цена до старта работы", "Без очередей по записи", "Коррекция до 5 дней"].map((item) => (
            <p key={item} className="rounded-xl bg-white/80 px-3 py-2 text-sm font-medium text-neutral-800">
              {item}
            </p>
          ))}
        </section>

        <section id="prices" className="rounded-3xl bg-[#f8f6f3] p-6 shadow-sm ring-1 ring-neutral-300/70">
          <div className="mb-5 text-center">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">Прайс-лист</p>
              <h2 className="mt-2 text-2xl font-bold md:text-3xl">Услуги и цены</h2>
            </div>
            <p className="text-sm text-neutral-600">Стоимость зависит от длины и густоты волос</p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {SERVICES.map((service) => (
              <button
                key={service.name}
                type="button"
                onClick={() => openLeadModal(service.name)}
                className="cursor-pointer rounded-2xl border border-neutral-300/80 bg-white/80 p-4 text-left transition duration-200 hover:scale-[1.015] hover:border-red-300 hover:bg-red-50/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{service.name}</p>
                    <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-800">{service.tag}</span>
                  </div>
                  <p className="font-bold text-red-800">{service.price}</p>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-sm text-neutral-600">Время: {service.time}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-red-100/70 p-4 text-sm text-neutral-800">
            Не знаете, какая услуга подойдет? Оставьте заявку, и администратор подскажет лучший вариант под ваши задачи и бюджет.
          </div>
        </section>

        <section className="space-y-5">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-neutral-900 md:text-5xl">Почему выбирают нас</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <article key={benefit} className="flex items-center gap-3 rounded-xl bg-[#f8f6f3] px-4 py-4 shadow-sm ring-1 ring-neutral-300/70">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-sm font-bold text-rose-700">
                  ✓
                </span>
                <p className="text-lg leading-relaxed text-neutral-800">{benefit}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#f8f6f3] p-6 shadow-sm ring-1 ring-neutral-300/70">
          <div className="mb-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">Отзывы</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Что говорят клиенты</h2>
          </div>
          <div className="mb-4 flex items-center justify-center gap-2 text-sm">
            <span className="font-bold text-red-800">4.9 / 5</span>
            <span className="text-neutral-600">на основе 300+ отзывов в картах и соцсетях</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <article key={review.author} className="rounded-2xl border border-neutral-300/80 bg-white/80 p-4 text-center">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-red-800">{review.service}</p>
                <p className="text-sm leading-relaxed text-neutral-800">{review.text}</p>
                <p className="mt-4 text-sm font-semibold text-neutral-900">{review.author}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#f8f6f3] p-6 shadow-sm ring-1 ring-neutral-300/70">
          <div className="mb-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">FAQ</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">Частые вопросы перед записью</h2>
          </div>
          <div className="grid gap-3">
            {FAQ.map((item) => (
              <details key={item.q} className="rounded-xl border border-neutral-300/80 bg-white/80 px-4 py-3">
                <summary className="cursor-pointer text-sm font-semibold text-neutral-900">{item.q}</summary>
                <p className="pt-2 text-sm leading-relaxed text-neutral-700">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-6 border-t border-neutral-300/70 bg-[#f8f6f3]">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-5 py-6 text-center text-sm text-neutral-600">
          <p className="font-semibold text-neutral-800">Парикмахерская У Дома</p>
          <p className="text-neutral-700">ул. Солнечная, 14 · Ежедневно 09:00-21:00 · {phone}</p>
          <p>© {new Date().getFullYear()} Парикмахерская У Дома. Все права защищены.</p>
        </div>
      </footer>

      <div className="fixed bottom-4 left-4 right-4 z-50 grid grid-cols-3 gap-2 md:hidden">
        <a
          href={phoneHref}
          onClick={() => trackEvent("cta_phone_click", { source: "mobile_sticky" })}
          className="flex h-11 items-center justify-center rounded-full bg-neutral-900 px-2 text-[11px] font-bold uppercase tracking-wide text-white"
        >
          Позвонить
        </a>
        <a
          href={whatsappHref}
          onClick={() => trackEvent("cta_whatsapp_click", { source: "mobile_sticky" })}
          className="flex h-11 items-center justify-center rounded-full bg-green-700 px-2 text-[11px] font-bold uppercase tracking-wide text-white"
        >
          WhatsApp
        </a>
        <button
          type="button"
          onClick={() => openLeadModal()}
          className="flex h-11 items-center justify-center rounded-full bg-red-700 px-2 text-[11px] font-bold uppercase tracking-wide text-white"
        >
          Заявка
        </button>
      </div>

      {isModalMounted ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          onClick={closeLeadModal}
          className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-200 ${
            isModalOpen ? "bg-neutral-950/60 opacity-100" : "bg-neutral-950/0 opacity-0"
          }`}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full max-w-4xl rounded-3xl bg-[#f2f3f7] p-5 shadow-2xl ring-1 ring-neutral-200 transition duration-200 md:p-6 ${
              isModalOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={closeLeadModal}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition hover:bg-white"
              aria-label="Закрыть форму"
            >
              ✕
            </button>
            <div className="mb-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">Онлайн-запись</p>
              <h2 id="lead-modal-title" className="mt-2 text-3xl font-bold text-neutral-900">
                Оставьте заявку за 1 минуту
              </h2>
            </div>
            {renderLeadForm(false)}
          </div>
        </div>
      ) : null}
    </div>
  );
}
