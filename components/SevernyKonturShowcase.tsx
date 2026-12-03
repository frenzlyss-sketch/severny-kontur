"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Flame, Home, MapPin, Phone, Send, Trees } from "lucide-react";
import HeaderNav from "@/components/HeaderNav";
import EstimatorWorkbench from "@/components/EstimatorWorkbench";
import TechnicalSpecsAndFaq from "@/components/TechnicalSpecsAndFaq";
import { CASE_STUDIES, ENGINEERING_PILLARS, PROJECTS_CATALOG } from "@/data/architecture";

const asset = (p: string) => `${(process.env.NEXT_PUBLIC_BASE_PATH || "").trim()}${p}`;

const CATEGORIES = ["Все проекты", "Дома ПМЖ", "Бани и СПА", "Компактные"] as const;

export default function SevernyKonturShowcase() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("Все проекты");
  const [presetComment, setPresetComment] = useState("");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Все проекты") return PROJECTS_CATALOG;
    return PROJECTS_CATALOG.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const handleSelectProject = (projectSummary: string) => {
    setPresetComment(projectSummary);
    const el = document.getElementById("request");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F3EE] text-[#1C201B]">
        <HeaderNav />

        <main>
          {/* Section 1: Asymmetric Nordic Architectural Hero */}
          <section id="top" className="pt-8 pb-14 lg:pt-12 lg:pb-20">
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6 py-2">
                  <div className="space-y-5">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-[#9E5A35]">
                      <Trees className="w-4 h-4 shrink-0" />
                      <span>Москва, Санкт-Петербург и вся Россия</span>
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] font-semibold tracking-tight text-[#1C201B]">
                      Каркасные дома и бани с{" "}
                      <span className="italic font-normal text-[#2F5D46]">
                        заводской геометрией
                      </span>{" "}
                      для жизни зимой
                    </h1>

                    <p className="text-base sm:text-lg leading-relaxed text-[#525951]">
                      Строим теплые дома ПМЖ и панорамные банные комплексы по СП 31-105 из
                      калиброванной доски камерной сушки 12%. Фиксируем смету в договоре и
                      сдаем объект под ключ за 28-78 дней.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-3.5">
                      <a
                        href="#calculator"
                        className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#2F5D46] text-white text-sm font-semibold hover:bg-[#234735] transition-colors"
                      >
                        Рассчитать смету онлайн
                        <ArrowDown className="w-4 h-4" />
                      </a>
                      <a
                        href="https://t.me/lrlllq?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%98%D0%BD%D1%82%D0%B5%D1%80%D0%B5%D1%81%D1%83%D0%B5%D1%82%20%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%20%D0%B8%20%D1%81%D0%BC%D0%B5%D1%82%D0%B0%20%D0%A1%D0%B5%D0%B2%D0%B5%D1%80%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%9A%D0%BE%D0%BD%D1%82%D1%83%D1%80%D0%B0"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] border border-[#1C201B] bg-white text-[#1C201B] text-sm font-semibold hover:bg-[#EAE6DD] transition-colors"
                      >
                        <Send className="w-4 h-4 text-[#2F5D46]" />
                        Написать в @lrlllq
                      </a>
                    </div>

                    <div className="pt-4 border-t border-[#D6D1C5] grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-semibold text-[#1C201B] tabular-nums block">от 36 500 руб.</span>
                        <span className="text-xs text-[#525951]">за м2 контура</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#1C201B] tabular-nums block">250 мм</span>
                        <span className="text-xs text-[#525951]">зимнее утепление</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1">
                        <a
                          href="tel:+79019500988"
                          className="font-semibold text-[#9E5A35] hover:underline tabular-nums whitespace-nowrap block"
                        >
                          +7 (901) 950-09-88
                        </a>
                        <span className="text-xs text-[#525951]">консультация сегодня</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col">
                  <div className="relative flex-1 min-h-[300px] lg:min-h-[540px] rounded-[6px] overflow-hidden border border-[#D6D1C5] bg-[#E2DDD2] group">
                    <Image
                      src={asset("/images/hero-barnhouse.webp")}
                      alt="Каркасный скандинавский дом Северный Контур среди сосен"
                      width={1376}
                      height={768}
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Engineering Standards Strip */}
          <section aria-label="Ключевые стандарты" className="bg-[#222922] text-white border-y border-[#343E34]">
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div key={pillar.label} className="space-y-1.5 lg:border-l lg:first:border-l-0 lg:border-[#343E34] lg:pl-7 lg:first:pl-0">
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-[#C68B65] tabular-nums block">
                    {pillar.metric}
                  </span>
                  <h2 className="text-sm font-semibold text-white">{pillar.label}</h2>
                  <p className="text-xs text-[#B8B4A8] leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Dense Interactive Catalog */}
          <section id="catalog" className="scroll-mt-24 py-16 lg:py-24 bg-[#F5F3EE]">
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D6D1C5] pb-8">
                <div className="space-y-2.5 max-w-xl">
                  <span className="text-sm font-semibold text-[#9E5A35] block">
                    Типовые и дорабатываемые проекты
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C201B]">
                    Каталог домов и банных комплексов
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Фильтр проектов по назначению"
                  className="flex flex-wrap gap-2 bg-[#EAE6DD] p-1.5 rounded-[5px] border border-[#D6D1C5]"
                >
                  {CATEGORIES.map((category) => {
                    const active = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 min-h-[42px] rounded-[4px] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? "bg-[#2F5D46] text-white"
                            : "text-[#525951] hover:text-[#1C201B]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProjects.map((project) => {
                  const warmMln = new Intl.NumberFormat("ru-RU").format(project.warmShellPrice);
                  const turnkeyMln = new Intl.NumberFormat("ru-RU").format(project.turnkeyPrice);
                  const tgMsg = encodeURIComponent(
                    `Здравствуйте! Пришлите планировку и смету по проекту "${project.name}" (${project.area} м2).`
                  );

                  return (
                    <article
                      key={project.id}
                      className="bg-white border border-[#D6D1C5] rounded-[6px] overflow-hidden flex flex-col justify-between group"
                    >
                      <div>
                        <div className="overflow-hidden aspect-[16/10] bg-[#EAE6DD]">
                          <Image
                            src={asset(project.image)}
                            alt={project.alt}
                            width={1376}
                            height={768}
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                          />
                        </div>

                        <div className="p-6 space-y-4">
                          <div className="flex items-baseline justify-between gap-2 text-xs font-semibold">
                            <span className="text-[#9E5A35]">{project.series}</span>
                            <span className="text-[#525951] tabular-nums whitespace-nowrap">
                              {project.area} м2, {project.buildDays}
                            </span>
                          </div>

                          <div>
                            <h3 className="font-display text-2xl font-semibold text-[#1C201B]">
                              {project.name}
                            </h3>
                            <p className="text-xs text-[#525951] mt-1">
                              Габариты {project.dimensions} / {project.bedrooms}
                            </p>
                          </div>

                          <p className="text-sm text-[#525951] leading-relaxed">{project.summary}</p>

                          <ul className="space-y-1.5 text-xs text-[#1C201B] pt-1">
                            {project.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <Check className="w-3.5 h-3.5 text-[#2F5D46] shrink-0 mt-0.5" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="p-6 pt-4 bg-[#FAF8F4] border-t border-[#E6E2D8] space-y-4">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <span className="text-[#525951] block">Теплый контур</span>
                            <span className="font-semibold text-sm text-[#1C201B] tabular-nums">
                              {warmMln} руб.
                            </span>
                          </div>
                          <div>
                            <span className="text-[#525951] block">Под ключ ПМЖ</span>
                            <span className="font-semibold text-sm text-[#2F5D46] tabular-nums">
                              {turnkeyMln} руб.
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <a
                            href={`https://t.me/lrlllq?text=${tgMsg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-[4px] bg-[#2F5D46] text-white text-xs font-semibold hover:bg-[#234735] transition-colors"
                          >
                            Смета в @lrlllq
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectProject(
                                `Интересует проект "${project.name}" (${project.area} м2, ${project.series})`
                              )
                            }
                            className="min-h-[42px] px-3.5 py-2 rounded-[4px] border border-[#D6D1C5] bg-white text-xs font-semibold text-[#1C201B] hover:border-[#1C201B] transition-colors cursor-pointer"
                          >
                            Уточнить
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 4: Interactive Configurator & Architectural Workbench */}
          <EstimatorWorkbench onApplyPreset={(text) => setPresetComment(text)} />

          {/* Section 5: Completed Case Studies (Alternating Asymmetric Stories) */}
          <section id="cases" className="scroll-mt-24 py-16 lg:py-24 bg-[#F5F3EE]">
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6D1C5] pb-8">
                <div className="space-y-2.5 max-w-2xl">
                  <span className="text-sm font-semibold text-[#9E5A35] block">
                    Практика строительства с реальной телеметрией тепла
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C201B]">
                    Реализованные объекты и бюджеты сдачи
                  </h2>
                </div>
                <a
                  href="tel:+79019500988"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5D46] hover:underline tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Записаться на просмотр: +7 (901) 950-09-88
                </a>
              </div>

              <div className="space-y-8">
                {CASE_STUDIES.map((cs, index) => (
                  <article
                    key={cs.id}
                    className="bg-white border border-[#D6D1C5] rounded-[6px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div
                      className={`lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[260px] bg-[#EAE6DD] ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={asset(cs.image)}
                        alt={cs.alt}
                        width={1376}
                        height={768}
                        loading="eager"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
                          <span className="inline-flex items-center gap-1.5 text-[#9E5A35]">
                            <MapPin className="w-3.5 h-3.5" />
                            {cs.region}
                          </span>
                          <span className="text-[#525951] tabular-nums">{cs.duration}</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C201B]">
                          {cs.projectTitle}
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm">
                          <div className="bg-[#FAF8F4] border border-[#E6E2D8] p-4 rounded-[4px]">
                            <span className="text-xs font-semibold text-[#525951] block mb-1">Задача участка</span>
                            <p className="text-[#1C201B] leading-relaxed">{cs.task}</p>
                          </div>
                          <div className="bg-[#FAF8F4] border border-[#E6E2D8] p-4 rounded-[4px]">
                            <span className="text-xs font-semibold text-[#2F5D46] block mb-1">Инженерное решение</span>
                            <p className="text-[#1C201B] leading-relaxed">{cs.solution}</p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E6E2D8] text-xs">
                        <div>
                          <span className="text-[#525951] block">Площадь</span>
                          <span className="font-semibold text-[#1C201B] mt-0.5 block">{cs.area}</span>
                        </div>
                        <div>
                          <span className="text-[#525951] block">Фундамент</span>
                          <span className="font-semibold text-[#1C201B] mt-0.5 block">{cs.foundation}</span>
                        </div>
                        <div>
                          <span className="text-[#525951] block">Теплопотери / пар</span>
                          <span className="font-semibold text-[#2F5D46] mt-0.5 inline-flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5 shrink-0" />
                            {cs.winterLoss}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#525951] block">Итог под ключ</span>
                          <span className="font-semibold text-sm text-[#1C201B] tabular-nums mt-0.5 inline-flex items-center gap-1">
                            <Home className="w-3.5 h-3.5 text-[#9E5A35] shrink-0" />
                            {cs.budget}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Sections 6, 7, 8, 9: Tech Specs, Process, FAQ + Lead Form, Footer */}
          <TechnicalSpecsAndFaq presetComment={presetComment} />
        </main>
      </div>
    </MotionConfig>
  );
}
