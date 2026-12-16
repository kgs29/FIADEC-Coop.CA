"use client";

import { CheckCircle2, Vault, Receipt, Landmark, FileSignature, Lock, Clock3, Target, Banknote, TrendingUp, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

const ALL = "all";

const products = [
  { key: "product_1", category: "services", Icon: Vault, href: "/web/contact-us" },
  { key: "product_2", category: "savings", Icon: Receipt, href: "/web/contact-us" },
  { key: "product_3", category: "accounts", Icon: Landmark, href: "/web/accounts" },
  { key: "product_4", category: "services", Icon: FileSignature, href: "/web/contact-us" },
  { key: "product_5", category: "savings", Icon: Lock, href: "/web/accounts" },
  { key: "product_6", category: "savings", Icon: Clock3, href: "/web/accounts" },
  { key: "product_7", category: "savings", Icon: Target, href: "/web/accounts" },
  { key: "product_8", category: "financement", Icon: Banknote, href: "/web/contact-us" },
  { key: "product_9", category: "financement", Icon: TrendingUp, href: "/web/contact-us" },
  { key: "product_10", category: "assurance", Icon: ShieldCheck, href: "/web/contact-us" },
  { key: "product_11", category: "savings", Icon: ShieldCheck, href: "/web/accounts" },
  { key: "product_12", category: "services", Icon: Clock3, href: "/web/contact-us" },
] as const;

const filters = [
  { key: ALL, label: "filter_all" },
  { key: "accounts", label: "filter_accounts" },
  { key: "savings", label: "filter_savings" },
  { key: "services", label: "filter_services" },
  { key: "financement", label: "filter_financement" },
  { key: "assurance", label: "filter_assurance" },
] as const;

export default function ServicesPage() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const visibleProducts = useMemo(
    () => (activeFilter === ALL ? products : products.filter((p) => p.category === activeFilter)),
    [activeFilter],
  );

  return (
    <main className="font-inter">
      {/* Hero */}
      <section data-fiad-reveal className="bg-muted py-16 md:py-24 border-b border-border">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="font-poppins text-3xl md:text-5xl font-bold text-foreground mb-6">
            {t("web_services.hero_title")}
          </h1>
          <p className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            {t("web_services.hero_subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`fiadec-interactive-button px-6 py-2 rounded-full border font-inter text-sm font-medium transition-colors ${
                  activeFilter === filter.key
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-foreground hover:border-primary"
                }`}
              >
                {t(`web_services.${filter.label}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section data-fiad-reveal className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProducts.map(({ key, Icon, href }, index) => (
              <motion.article
                key={key}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.97 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.28, delay: Math.min(index, 5) * 0.035, layout: { type: "spring", stiffness: 320, damping: 30 } }}
                className="bg-card border border-border fiadec-motion-card rounded-xl p-6 hover:shadow-[0px_4px_20px_rgba(0,0,0,0.05)] transition-shadow flex flex-col h-full"
              >
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-poppins text-xl font-bold text-foreground mb-3">{t(`web_services.${key}_title`)}</h3>
                <p className="font-inter text-muted-foreground mb-6 flex-grow">{t(`web_services.${key}_desc`)}</p>
                <div className="border-t border-border pt-4 mb-6">
                  <ul className="space-y-2">
                    {["feat_1", "feat_2", "feat_3"].map((f) => {
                      const val = t(`web_services.${key}_${f}`, { defaultValue: "" });
                      if (!val) return null;
                      return (
                        <li key={f} className="flex items-center gap-2 text-foreground text-xs font-inter">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" /> {val}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <Link
                  href={href}
                  className="fiadec-interactive-button w-full text-center py-3 text-primary border-2 border-primary rounded-lg font-inter text-sm font-bold hover:bg-accent transition-colors mt-auto"
                >
                  {t("web_services.product_cta")}
                </Link>
              </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-fiad-reveal className="relative py-16 md:py-20 px-6 text-center bg-primary text-primary-foreground">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-poppins text-2xl md:text-4xl font-bold mb-6">{t("web_services.cta_title")}</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 font-inter">{t("web_services.cta_text")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/web/contact-us"
              className="fiadec-interactive-button px-8 py-4 bg-card text-primary font-bold rounded-full shadow-lg hover:bg-background transition-all duration-300"
            >
              {t("web_services.cta_button_consultation")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
