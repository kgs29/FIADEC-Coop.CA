"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Newspaper, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const posterPath = "/web-site/assemblee-generale-fongo-tongo-2026.jpeg";

export default function ActualitesPage() {
  const { t } = useTranslation();

  return (
    <main className="font-inter">
      <section data-fiad-reveal className="relative isolate overflow-hidden border-b border-border bg-primary py-20 text-primary-foreground md:py-28">
        <div className="absolute inset-0 opacity-20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/web-site/about-team.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/75" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-6xl px-6">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {t("news_page_kicker")}
          </p>
          <h1 className="max-w-3xl font-poppins text-4xl font-bold leading-tight md:text-5xl">
            {t("news_title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
            {t("news_subtitle")}
          </p>
          <a
            href="#actualites"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90"
          >
            {t("news_page_cta")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section data-fiad-reveal id="actualites" className="relative overflow-hidden bg-background py-16 md:py-24">
        <div className="pointer-events-none absolute -left-28 top-20 h-64 w-64 rounded-full bg-primary/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute -right-28 bottom-10 h-72 w-72 rounded-full bg-accent/[0.08] blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-primary">
              <Newspaper className="h-4 w-4" aria-hidden="true" />
              FIADEC-COOP-CA
            </p>
            <h2 className="font-poppins text-3xl font-bold text-foreground md:text-4xl">
              {t("news_page_section_title")}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {t("news_page_section_subtitle")}
            </p>
          </div>

          <article className="fiadec-motion-card grid overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_70px_-36px_rgba(13,75,43,0.35)] lg:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.18fr)]">
            <a
              href={posterPath}
              target="_blank"
              rel="noreferrer"
              aria-label={t("news_event_open_poster")}
              className="group relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#e8f3e9] p-4 sm:p-7 lg:min-h-[620px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.95),rgba(226,241,227,0.7)_70%)]" />
              <Image
                src={posterPath}
                alt={t("news_event_poster_alt")}
                width={910}
                height={1280}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="relative z-[1] max-h-[680px] w-auto max-w-full rounded-lg object-contain shadow-[0_18px_45px_rgba(16,55,33,0.25)] transition-transform duration-500 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-7 left-1/2 z-[2] -translate-x-1/2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-primary opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                {t("news_event_open_poster")}
              </span>
            </a>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("news_event_category")}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {t("news_event_archive_label")}
                </span>
              </div>

              <h3 className="font-poppins text-2xl font-bold leading-tight text-foreground sm:text-3xl">
                {t("news_event_title")}
              </h3>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                {t("news_event_description")}
              </p>

              <div className="mt-8 space-y-4 border-y border-border py-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("news_event_date_label")}
                    </p>
                    <p className="mt-1 font-semibold text-foreground">
                      {t("news_event_date")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("news_event_location_label")}
                    </p>
                    <p className="mt-1 font-semibold text-foreground">
                      {t("news_event_location")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={posterPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-md shadow-primary/15 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg"
                >
                  {t("news_event_open_poster")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section data-fiad-reveal className="border-t border-border bg-muted py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              {t("news_page_contact_cta")}
            </p>
            <h2 className="mt-2 font-poppins text-2xl font-bold text-foreground md:text-3xl">
              {t("news_page_contact_title")}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {t("news_page_contact_description")}
            </p>
          </div>
          <Link
            href="/web/contact-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-7 py-3 font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            {t("news_page_contact_cta")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
