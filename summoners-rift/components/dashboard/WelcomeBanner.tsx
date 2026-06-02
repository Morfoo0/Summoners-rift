"use client";

import { useLang } from "@/components/layout/LanguageProvider";

export function WelcomeBanner() {
  const { t } = useLang();

  return (
    <div className="bg-gradient-to-r from-gold/10 via-gold/5 to-transparent border border-gold/20 rounded-xl p-6 text-center">
      <p className="text-lg font-bold text-gold">
        {t("welcome")}
      </p>
    </div>
  );
}
