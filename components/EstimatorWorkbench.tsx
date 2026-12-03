"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Ruler, ShieldCheck } from "lucide-react";

const asset = (p: string) => `${(process.env.NEXT_PUBLIC_BASE_PATH || "").trim()}${p}`;

const BUILD_TYPES = [
  { id: "house", label: "Каркасный дом ПМЖ", rateWarm: 36500, rateTurnkey: 52500, minArea: 70, maxArea: 220, defaultArea: 120 },
  { id: "banya", label: "Баня-СПА с террасой", rateWarm: 38500, rateTurnkey: 55000, minArea: 32, maxArea: 110, defaultArea: 48 },
  { id: "combo", label: "Комплекс Дом + Баня", rateWarm: 35500, rateTurnkey: 51000, minArea: 120, maxArea: 280, defaultArea: 165 },
] as const;

const ARCHITECTURES = [
  { id: "barnhouse", label: "Барнхаус с фальцем", img: "/images/hero-barnhouse.webp", desc: "Высокий второй свет и кликфальц без свесов" },
  { id: "scandi", label: "Скандинавский одноэтажник", img: "/images/interior-timber.webp", desc: "Рациональная геометрия с крытой террасой" },
  { id: "sauna-glass", label: "Парная и СПА-павильон", img: "/images/sauna-terrace.webp", desc: "Алтайский кедр, термоосина и каменка" },
] as const;

const PACKAGES = [
  { id: "warm", label: "Теплый контур 200 мм", desc: "Фундамент, силовой каркас 12%, кровля, окна, внешняя отделка" },
  { id: "turnkey", label: "Под ключ для ПМЖ 250 мм", desc: "Плюс все сети, отопление, электрика, санузлы и чистовая отделка" },
] as const;

const ADDONS = [
  { id: "ushp", label: "Фундамент УШП с теплым полом", pricePerSqm: 7900 },
  { id: "terrace", label: "Терраса из термоясеня 24 м2", fixedPrice: 360000 },
  { id: "panoramic", label: "Панорамный портал HS-слайдер", fixedPrice: 290000 },
] as const;

interface EstimatorProps {
  onApplyPreset?: (summary: string) => void;
}

export default function EstimatorWorkbench({ onApplyPreset }: EstimatorProps) {
  const [buildId, setBuildId] = useState<(typeof BUILD_TYPES)[number]["id"]>("house");
  const [archId, setArchId] = useState<(typeof ARCHITECTURES)[number]["id"]>("barnhouse");
  const [packId, setPackId] = useState<(typeof PACKAGES)[number]["id"]>("turnkey");
  const [area, setArea] = useState<number>(120);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["terrace"]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const activeBuild = BUILD_TYPES.find((b) => b.id === buildId) ?? BUILD_TYPES[0];
  const activeArch = ARCHITECTURES.find((a) => a.id === archId) ?? ARCHITECTURES[0];
  const activePack = PACKAGES.find((p) => p.id === packId) ?? PACKAGES[0];

  const handleBuildChange = (id: (typeof BUILD_TYPES)[number]["id"]) => {
    setBuildId(id);
    const found = BUILD_TYPES.find((b) => b.id === id);
    if (found) setArea(found.defaultArea);
    if (id === "banya") setArchId("sauna-glass");
    else if (archId === "sauna-glass") setArchId("barnhouse");
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const baseRate = packId === "turnkey" ? activeBuild.rateTurnkey : activeBuild.rateWarm;
    let total = area * baseRate;

    ADDONS.forEach((addon) => {
      if (selectedAddons.includes(addon.id)) {
        total += "pricePerSqm" in addon ? area * addon.pricePerSqm : addon.fixedPrice;
      }
    });

    const days = Math.round(
      (packId === "turnkey" ? 38 : 26) + area * 0.24 + (selectedAddons.includes("ushp") ? 10 : 0)
    );
    return {
      total,
      monthlyRate: Math.round(total * 0.0082),
      days,
      timberVolume: (area * 0.24).toFixed(1),
    };
  }, [area, packId, activeBuild, selectedAddons]);

  const formattedPrice = new Intl.NumberFormat("ru-RU").format(calculation.total);
  const formattedMonthly = new Intl.NumberFormat("ru-RU").format(calculation.monthlyRate);

  const summaryText = `${activeBuild.label} (${activeArch.label}), ${area} м2, комплектация: ${activePack.label}. Ориентир: ${formattedPrice} руб., срок около ${calculation.days} дней.`;
  const tgUrl = `https://t.me/lrlllq?text=${encodeURIComponent(
    `Здравствуйте! Рассчитал смету в Северном Контуре: ${summaryText}`
  )}`;

  return (
    <section id="calculator" className="scroll-mt-24 py-16 lg:py-24 bg-[#EAE6DD] border-y border-[#D6D1C5]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-sm font-semibold text-[#9E5A35] block">
              Инженерный конфигуратор сметы
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-semibold text-[#1C201B]">
              Рассчитайте бюджет строительства за 30 секунд
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Тип постройки"
            className="flex flex-wrap gap-2 bg-[#F5F3EE] p-1.5 rounded-[6px] border border-[#D6D1C5]"
          >
            {BUILD_TYPES.map((type) => {
              const isSelected = type.id === buildId;
              return (
                <button
                  key={type.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleBuildChange(type.id)}
                  className={`px-4 py-2.5 min-h-[44px] rounded-[4px] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-[#2F5D46] text-white"
                      : "text-[#525951] hover:text-[#1C201B]"
                  }`}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#F5F3EE] border border-[#D6D1C5] rounded-[6px] p-6 sm:p-8 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="area-slider" className="text-sm font-semibold text-[#1C201B] flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#9E5A35]" />
                  Общая площадь теплого контура
                </label>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-[#2F5D46] tabular-nums">
                  {area} м2
                </span>
              </div>
              <input
                id="area-slider"
                type="range"
                min={activeBuild.minArea}
                max={activeBuild.maxArea}
                step={2}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full accent-[#2F5D46] h-2 bg-[#D6D1C5] rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#525951] tabular-nums">
                <span>{activeBuild.minArea} м2</span>
                <span>Оптимум под семью: {Math.round((activeBuild.minArea + activeBuild.maxArea) / 2)} м2</span>
                <span>{activeBuild.maxArea} м2</span>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-semibold text-[#1C201B] block">
                Архитектурный стиль фасада
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ARCHITECTURES.map((arch) => {
                  const active = arch.id === archId;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => setArchId(arch.id)}
                      className={`p-4 rounded-[5px] border text-left transition-colors cursor-pointer min-h-[44px] ${
                        active
                          ? "bg-white border-[#2F5D46] text-[#1C201B] shadow-xs"
                          : "bg-white/60 border-[#D6D1C5] text-[#525951] hover:border-[#8C9389]"
                      }`}
                    >
                      <span className="text-sm font-semibold block text-[#1C201B]">
                        {arch.label}
                      </span>
                      <span className="text-xs text-[#525951] mt-1 block leading-snug">
                        {arch.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-semibold text-[#1C201B] block">
                Комплектация сборки
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PACKAGES.map((pkg) => {
                  const active = pkg.id === packId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setPackId(pkg.id)}
                      className={`p-4 rounded-[5px] border text-left transition-colors cursor-pointer min-h-[44px] ${
                        active
                          ? "bg-[#222922] border-[#222922] text-white"
                          : "bg-white border-[#D6D1C5] text-[#1C201B] hover:border-[#8C9389]"
                      }`}
                    >
                      <span className="text-sm font-semibold block">{pkg.label}</span>
                      <span className={`text-xs mt-1 block ${active ? "text-[#D6D1C5]" : "text-[#525951]"}`}>
                        {pkg.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-sm font-semibold text-[#1C201B] block">
                Инженерные и архитектурные опции
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`p-3.5 rounded-[5px] border text-left transition-colors cursor-pointer flex items-start gap-2.5 min-h-[44px] ${
                        checked
                          ? "bg-white border-[#2F5D46] text-[#1C201B]"
                          : "bg-white/60 border-[#D6D1C5] text-[#525951]"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 mt-0.5 rounded-[3px] flex items-center justify-center shrink-0 border ${
                          checked ? "bg-[#2F5D46] border-[#2F5D46] text-white" : "border-[#999E96]"
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-xs font-medium leading-snug">{addon.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary Card with tactile architectural tilt focus */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
                setTilt({ rx, ry });
              }}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
              className="bg-[#222922] text-white rounded-[6px] border border-[#364036] overflow-hidden"
            >
              <div className="relative aspect-[16/9] bg-[#1C201B] overflow-hidden">
                <Image
                  src={asset(activeArch.img)}
                  alt={activeArch.label}
                  width={1376}
                  height={768}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#364036] pb-5">
                  <div>
                    <span className="text-xs text-[#C4BFB2] block">Предварительный расчет</span>
                    <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-white mt-1">
                      {formattedPrice} руб.
                    </p>
                  </div>
                  <span className="text-xs text-[#C4BFB2] tabular-nums">
                    Ипотека от {formattedMonthly} руб./мес
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm border-b border-[#364036] pb-5">
                  <div>
                    <span className="text-xs text-[#9AA299] block">Срок сборки</span>
                    <span className="font-semibold tabular-nums mt-0.5 block">{calculation.days} дней</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#9AA299] block">Объем бруса</span>
                    <span className="font-semibold tabular-nums mt-0.5 block">{calculation.timberVolume} м3</span>
                  </div>
                  <div>
                    <span className="text-xs text-[#9AA299] block">Гарантия</span>
                    <span className="font-semibold tabular-nums mt-0.5 block">10 лет</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href={tgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#2F5D46] text-white text-sm font-semibold hover:bg-[#3B7357] transition-colors"
                  >
                    Получить детальную смету в @lrlllq
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      if (onApplyPreset) onApplyPreset(summaryText);
                      const el = document.getElementById("request");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[4px] border border-[#475247] text-sm font-medium text-[#E5E2D9] hover:border-white transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#C68B65]" />
                    Зафиксировать расчет в форме ниже
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
