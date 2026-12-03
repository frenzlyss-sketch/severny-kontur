"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, Send, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#catalog", label: "Проекты" },
  { href: "#calculator", label: "Калькулятор" },
  { href: "#cases", label: "Объекты" },
  { href: "#tech", label: "Конструктив" },
  { href: "#faq", label: "Вопросы" },
] as const;

export default function HeaderNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F3EE]/95 backdrop-blur-md border-b border-[#D6D1C5]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-7 xl:px-10 h-20 flex items-center justify-between gap-3 xl:gap-4">
        <a href="#top" className="flex items-center gap-2.5 xl:gap-3 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5D46]">
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="w-8 h-8 shrink-0"
            fill="none"
          >
            <rect width="36" height="36" rx="6" fill="#222922" />
            <path d="M8 20L18 9.5L28 20" stroke="#F5F3EE" strokeWidth="2.2" />
            <path d="M12 18V27H24V18" stroke="#F5F3EE" strokeWidth="2.2" />
            <rect x="16" y="21" width="4" height="6" fill="#9E5A35" />
          </svg>
          <div className="leading-none">
            <span className="font-display text-base xl:text-lg font-semibold tracking-tight text-[#1C201B] whitespace-nowrap block">
              Северный Контур
            </span>
            <span className="text-[11px] text-[#525951] whitespace-nowrap block mt-0.5">
              Дома и бани по РФ
            </span>
          </div>
        </a>

        <nav aria-label="Основная навигация" className="hidden lg:flex items-center gap-3.5 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] xl:text-sm font-medium text-[#525951] hover:text-[#1C201B] transition-colors whitespace-nowrap py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5D46]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 xl:gap-4 shrink-0">
          <a
            href="tel:+79019500988"
            className="inline-flex items-center gap-1.5 xl:gap-2 text-[13px] xl:text-sm font-semibold tabular-nums text-[#1C201B] hover:text-[#2F5D46] transition-colors whitespace-nowrap py-2"
          >
            <Phone className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#9E5A35] shrink-0" />
            +7 (901) 950-09-88
          </a>
          <a
            href="https://t.me/lrlllq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-5 py-2.5 min-h-[44px] rounded-[4px] bg-[#2F5D46] text-white text-[13px] xl:text-sm font-medium hover:bg-[#234735] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2F5D46]"
          >
            <Send className="w-3.5 h-3.5 shrink-0" />
            Telegram @lrlllq
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={mobileOpen}
          className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-[4px] border border-[#D6D1C5] bg-white text-[#1C201B] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D6D1C5] bg-[#F5F3EE] px-5 py-5 space-y-4">
          <nav aria-label="Мобильное меню" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-[4px] bg-white border border-[#D6D1C5] text-sm font-medium text-[#1C201B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href="tel:+79019500988"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[4px] border border-[#1C201B] bg-white text-sm font-semibold tabular-nums text-[#1C201B]"
            >
              <Phone className="w-4 h-4 text-[#9E5A35]" />
              +7 (901) 950-09-88
            </a>
            <a
              href="https://t.me/lrlllq"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#2F5D46] text-white text-sm font-medium"
            >
              <Send className="w-4 h-4" />
              Написать в @lrlllq
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
