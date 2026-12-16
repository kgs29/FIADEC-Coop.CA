"use client";
import ChatWidget from "@/components/custum/ChatWidget";
import Footer from "@/components/custum/Footer";
import Header from "@/components/custum/Header";
import ScrollDirectionButton from "@/components/custum/ScrollDirectionButton";
import { usePathname } from "next/navigation";
import { Inter, Montserrat } from "next/font/google";
import { useEffect, useState } from "react";
import ChristmasEffects, { isChristmasPeriod } from "@/components/custum/ChristmasEffects";
import { PublicPageTransition, PublicScrollProgress, PublicScrollReveals } from "@/components/custum/PublicMotion";

// Police d'affichage FIADEC (Montserrat), exposée sous la même variable CSS
// --font-poppins pour que les classes utilitaires `font-poppins` déjà utilisées
// dans tout le site public rendent automatiquement en Montserrat.
const poppins = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAuthPage =
    pathname.includes("/web/login") || pathname.includes("/web/reset-password");
  const [christmasMode, setChristmasMode] = useState(false);

  useEffect(() => {
    const refreshSeason = () => setChristmasMode(isChristmasPeriod(new Date()));

    // Check after hydration, then again on focus/visibility and periodically so
    // a tab left open across New Year's Day switches back without a reload.
    refreshSeason();
    const intervalId = window.setInterval(refreshSeason, 60_000);
    window.addEventListener("focus", refreshSeason);
    document.addEventListener("visibilitychange", refreshSeason);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", refreshSeason);
      document.removeEventListener("visibilitychange", refreshSeason);
    };
  }, []);

  const showChristmasDecorations = christmasMode && !isAuthPage;

  return (
    <div className={`${poppins.variable} ${inter.variable} ${showChristmasDecorations ? "fiadec-christmas-season" : ""}`}>
      <ChristmasEffects active={showChristmasDecorations} />
      {!isAuthPage && <PublicScrollProgress />}
      {!isAuthPage && <PublicScrollReveals routeKey={pathname} />}
      {!isAuthPage && <Header christmasMode={showChristmasDecorations} />}
      {isAuthPage ? children : <PublicPageTransition routeKey={pathname}>{children}</PublicPageTransition>}
      {!isAuthPage && <Footer christmasMode={showChristmasDecorations} />}
      {!isAuthPage && <ScrollDirectionButton />}
      {!isAuthPage && <ChatWidget />}
    </div>
  );
}
