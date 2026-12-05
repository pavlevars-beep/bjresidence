"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { useLanguage } from "@/i18n/LanguageContext";

/** Slim band on the homepage pointing EXPO 2027 volunteers to /expo-2027. */
export function ExpoPromo() {
  const { dict } = useLanguage();

  return (
    <section className="py-6 sm:py-8">
      <Container>
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-olive-dark px-6 py-6 text-cream shadow-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-4">
            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream/10 text-wood sm:flex">
              <Sparkles size={22} />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-wood">{dict.expoPromo.eyebrow}</span>
              <p className="mt-1 text-lg font-semibold sm:text-xl">{dict.expoPromo.title}</p>
              <p className="mt-1 text-sm text-cream/70">{dict.expoPromo.text}</p>
            </div>
          </div>
          <LinkButton href="/expo-2027" variant="secondary" className="shrink-0">
            {dict.expoPromo.cta} <ArrowRight size={16} />
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
