"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Bus, CalendarCheck, CheckCircle2, FileCheck2, Moon, Percent } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button, LinkButton } from "@/components/ui/Button";
import { useLanguage } from "@/i18n/LanguageContext";
import { EXPO_OFFER, EXPO_VOLUNTEER_COPY, type VolunteerStatus } from "@/content/expo-volunteers";
import { siteConfig } from "@/config/site";

const BENEFIT_ICONS = [Percent, BedDouble, CalendarCheck, FileCheck2, Bus, Moon] as const;
const STATUSES: VolunteerStatus[] = ["selected", "applied", "planning"];

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink/35 focus:border-olive-dark focus:outline-none focus:ring-2 focus:ring-olive-dark/20";

export function ExpoVolunteersLanding() {
  const { locale } = useLanguage();
  const t = EXPO_VOLUNTEER_COPY[locale];
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("submitting");
    try {
      const res = await fetch("/api/expo-volunteer-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form.entries()), locale }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section className="bg-cream">
        <Container className="grid items-center gap-10 pb-14 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-wood">{t.eyebrow}</span>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70 sm:text-lg">{t.subtitle}</p>

            <div className="mt-7 inline-flex flex-wrap items-end gap-x-4 gap-y-1 rounded-3xl bg-olive-dark px-6 py-4 text-cream shadow-soft">
              <span className="text-4xl font-bold">{EXPO_OFFER.volunteerPrice} {EXPO_OFFER.currency}</span>
              <span className="pb-1 text-sm text-cream/80">{t.priceLabel}</span>
              <span className="pb-1 text-sm text-cream/60 line-through">
                {EXPO_OFFER.regularPrice} {EXPO_OFFER.currency}
              </span>
            </div>
            <p className="mt-3 max-w-lg text-sm text-ink/55">{t.priceNote}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="#inquiry" variant="primary">
                {t.ctaPrimary} <ArrowRight size={16} />
              </LinkButton>
              <LinkButton
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </LinkButton>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-card">
            <Image
              src="/images/gallery/kabina.webp"
              alt="BJ Residence cabin"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-wood px-4 py-1.5 text-sm font-semibold text-cream shadow-soft">
              −{EXPO_OFFER.discountPercent}% · EXPO 2027
            </span>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.benefitsTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.benefits.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] ?? CheckCircle2;
              return (
                <li key={b.title} className="rounded-3xl border border-ink/8 bg-white/70 p-6 shadow-soft">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-olive-dark/10 text-olive-dark">
                    <Icon size={20} />
                  </div>
                  <p className="mt-4 text-base font-semibold text-ink">{b.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{b.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-ink py-14 text-cream sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{t.factsTitle}</h2>
            <dl className="mt-6 divide-y divide-cream/10 rounded-3xl bg-cream/5 px-6">
              {t.facts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-sm text-cream/55">{f.label}</dt>
                  <dd className="text-sm font-medium sm:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-cream/65">{t.commuteNote}</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">{t.stepsTitle}</h2>
            <ol className="mt-6 flex flex-col gap-4">
              {t.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wood text-sm font-semibold">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-base leading-relaxed text-cream/85">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="inquiry" className="scroll-mt-24 py-14 sm:py-20">
        <Container className="max-w-3xl">
          <div className="rounded-3xl border border-ink/8 bg-white/70 p-6 shadow-soft sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">{t.formTitle}</h2>
            <p className="mt-1 text-sm text-ink/60">{t.formSubtitle}</p>

            {status === "success" ? (
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-olive-dark/10 p-5 text-olive-dark">
                <CheckCircle2 className="mt-0.5 shrink-0" size={22} />
                <p className="text-sm leading-relaxed">{t.form.success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <FormField label={t.form.name}>
                  <input name="name" required autoComplete="name" className={inputClass} />
                </FormField>
                <FormField label={t.form.email}>
                  <input name="email" type="email" required autoComplete="email" className={inputClass} />
                </FormField>
                <FormField label={t.form.phone}>
                  <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
                </FormField>
                <FormField label={t.form.country}>
                  <input name="country" className={inputClass} />
                </FormField>
                <FormField label={t.form.arrival}>
                  <input name="arrivalDate" type="date" required min="2027-01-01" max="2027-09-30" className={inputClass} />
                </FormField>
                <FormField label={t.form.departure}>
                  <input name="departureDate" type="date" min="2027-01-01" max="2027-12-31" className={inputClass} />
                </FormField>
                <FormField label={t.form.status} className="sm:col-span-2">
                  <select name="volunteerStatus" defaultValue="selected" className={inputClass}>
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{t.form.statusOptions[s]}</option>
                    ))}
                  </select>
                </FormField>
                <FormField label={t.form.note} className="sm:col-span-2">
                  <textarea name="note" rows={3} placeholder={t.form.notePlaceholder} className={inputClass} />
                </FormField>
                <div className="sm:col-span-2">
                  <Button type="submit" disabled={status === "submitting"}>
                    {status === "submitting" ? t.form.sending : t.form.submit}
                  </Button>
                  {status === "error" && <p className="mt-2 text-sm text-red-700">{t.form.error}</p>}
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.faqTitle}</h2>
          <div className="mt-6 flex flex-col gap-3">
            {t.faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-ink/10 bg-white/70 p-5">
                <summary className="cursor-pointer list-none text-base font-semibold text-ink marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.a}</p>
              </details>
            ))}
          </div>
          <Link
            href="/blog/expo-2027-volunteer-accommodation-belgrade"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-olive-dark hover:underline"
          >
            {t.blogLink} <ArrowRight size={15} />
          </Link>
        </Container>
      </section>
    </>
  );
}

function FormField({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <span className="text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</span>
      {children}
    </label>
  );
}
