"use client";

import React, { useState } from "react";
import { ChevronDown, Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { FAQ_ITEMS, WALL_SPECS, WORK_STAGES } from "@/data/architecture";

interface TechAndFaqProps {
  presetComment: string;
}

export default function TechnicalSpecsAndFaq({ presetComment }: TechAndFaqProps) {
  const [wallMode, setWallMode] = useState<"winter-pmz" | "seasonal">("winter-pmz");
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("Москва и МО");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeWall = WALL_SPECS.find((w) => w.id === wallMode) ?? WALL_SPECS[0];
  const mergedNote = (note || presetComment).trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setFormError("Укажите ваше имя для обращения.");
      return;
    }
    if (digits.length < 10) {
      setFormError("Введите корректный номер телефона (от 10 цифр).");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  const directTgHref = `https://t.me/lrlllq?text=${encodeURIComponent(
    `Заявка с сайта Северный Контур. Имя: ${name || "не указано"}, тел: ${phone || "не указан"}, регион: ${region}${
      mergedNote ? `, комментарий: ${mergedNote}` : ""
    }`
  )}`;

  return (
    <>
      {/* Technical Wall-Pie Comparison */}
      <section id="tech" className="scroll-mt-24 py-16 lg:py-24 bg-[#222922] text-white">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#364036] pb-8">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-sm font-semibold text-[#C68B65] block">
                Разрез стены и конструктив по СП 31-105
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.12]">
                Инженерная начинка теплового контура
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 bg-[#1A201A] p-1.5 rounded-[5px] border border-[#364036]">
              {WALL_SPECS.map((mode) => {
                const isSel = mode.id === wallMode;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setWallMode(mode.id)}
                    className={`px-4 py-2.5 min-h-[44px] rounded-[4px] text-sm font-medium transition-colors cursor-pointer ${
                      isSel ? "bg-[#2F5D46] text-white" : "text-[#B8B4A8] hover:text-white"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#1A201A] border border-[#364036] rounded-[6px] p-6">
            <div>
              <span className="text-xs text-[#9EA49D] block">Суммарная толщина</span>
              <span className="text-lg font-semibold tabular-nums mt-1 block">{activeWall.totalThickness}</span>
            </div>
            <div>
              <span className="text-xs text-[#9EA49D] block">Сопротивление теплопередаче</span>
              <span className="text-lg font-semibold tabular-nums mt-1 block">{activeWall.heatResistance}</span>
            </div>
            <div>
              <span className="text-xs text-[#9EA49D] block">Экономика эксплуатации</span>
              <span className="text-lg font-semibold tabular-nums mt-1 block text-[#C68B65]">
                {activeWall.heatingEstimate}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#364036] rounded-[6px]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#1A201A] border-b border-[#364036] text-xs text-[#9EA49D]">
                  <th className="py-4 px-5 font-medium">Узел / слой конструктива</th>
                  <th className="py-4 px-5 font-medium">Спецификация материала</th>
                  <th className="py-4 px-5 font-medium">Инженерная задача</th>
                </tr>
              </thead>
              <tbody>
                {activeWall.layers.map((row) => (
                  <tr
                    key={row.layer}
                    className="border-b last:border-b-0 border-[#2F382F] text-sm hover:bg-[#273027] transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-white whitespace-nowrap">{row.layer}</td>
                    <td className="py-4 px-5 text-[#D8D4C9]">{row.spec}</td>
                    <td className="py-4 px-5 text-[#A7ADA6]">{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Genuine 6-Step Construction Timeline */}
      <section id="process" className="scroll-mt-24 py-16 lg:py-24 bg-[#F5F3EE]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-sm font-semibold text-[#9E5A35] block">
              Последовательность работ по договору
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C201B]">
              От геологии участка до приемки тепловизором
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORK_STAGES.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#D6D1C5] rounded-[6px] p-6 sm:p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                    <span className="text-[#9E5A35]">Этап {item.step}</span>
                    <span className="text-[#525951]">{item.days}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#1C201B]">{item.title}</h3>
                  <p className="text-sm text-[#525951] leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-4 border-t border-[#EAE6DD] text-xs font-medium text-[#2F5D46]">
                  Итог: {item.artifact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded FAQ + Client-Validated Lead Form */}
      <section id="faq" className="scroll-mt-24 py-16 lg:py-24 bg-[#EAE6DD] border-t border-[#D6D1C5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <span className="text-sm font-semibold text-[#9E5A35] block">
                Ответы инженера и юридический отдел
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C201B]">
                Частые вопросы перед стартом стройки
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = faq.id === openFaq;
                return (
                  <div
                    key={faq.id}
                    className="bg-[#F5F3EE] border border-[#D6D1C5] rounded-[5px] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? "" : faq.id)}
                      className="w-full px-5 py-4 min-h-[52px] text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white transition-colors"
                    >
                      <span className="text-base font-semibold text-[#1C201B]">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#525951] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-[#525951] leading-relaxed border-t border-[#E4DFD4] pt-3.5 bg-white">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            id="request"
            className="scroll-mt-24 lg:col-span-5 bg-white border border-[#D6D1C5] rounded-[6px] p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-sm font-semibold text-[#2F5D46] block">
                Прямой запрос главному инженеру
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C201B]">
                Получите смету и посадку дома на ваш участок
              </h3>
              <p className="text-sm text-[#525951]">
                Оставьте контакты или сразу напишите в Telegram @lrlllq: подготовим
                комплектацию, график этапов и расчет под ваш регион.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="lead-name" className="block text-xs font-semibold text-[#1C201B] mb-1.5">
                  Как к вам обращаться
                </label>
                <input
                  id="lead-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например: Алексей"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[#D6D1C5] bg-[#F5F3EE] text-sm text-[#1C201B] focus:outline-none focus:border-[#2F5D46]"
                />
              </div>

              <div>
                <label htmlFor="lead-phone" className="block text-xs font-semibold text-[#1C201B] mb-1.5">
                  Телефон или Telegram
                </label>
                <input
                  id="lead-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (9__) ___-__-__"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[#D6D1C5] bg-[#F5F3EE] text-sm tabular-nums text-[#1C201B] focus:outline-none focus:border-[#2F5D46]"
                />
              </div>

              <div>
                <label htmlFor="lead-region" className="block text-xs font-semibold text-[#1C201B] mb-1.5">
                  Регион застройки
                </label>
                <select
                  id="lead-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-[4px] border border-[#D6D1C5] bg-[#F5F3EE] text-sm text-[#1C201B] focus:outline-none focus:border-[#2F5D46]"
                >
                  <option value="Москва и МО">Москва и Московская область</option>
                  <option value="Санкт-Петербург и ЛО">Санкт-Петербург и Ленобласть</option>
                  <option value="Центральный и Приволжский ФО">Центральный / Приволжский регион</option>
                  <option value="Доставка домокомплекта по РФ">Доставка заводского комплекта по РФ</option>
                </select>
              </div>

              <div>
                <label htmlFor="lead-note" className="block text-xs font-semibold text-[#1C201B] mb-1.5">
                  Пожелания или выбранный проект
                </label>
                <textarea
                  id="lead-note"
                  rows={3}
                  value={note || presetComment}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Площадь дома, нужен ли фундамент УШП или баня на участке"
                  className="w-full px-4 py-2.5 rounded-[4px] border border-[#D6D1C5] bg-[#F5F3EE] text-sm text-[#1C201B] focus:outline-none focus:border-[#2F5D46]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              {submitted ? (
                <div className="p-4 rounded-[4px] bg-[#EEF4F0] border border-[#2F5D46] space-y-2.5">
                  <p className="text-sm font-semibold text-[#1C201B] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2F5D46]" />
                    Параметры заявки подготовлены
                  </p>
                  <p className="text-xs text-[#525951]">
                    Отправьте собранное сообщение напрямую в Telegram @lrlllq или позвоните на +7 (901) 950-09-88.
                  </p>
                  <a
                    href={directTgHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#2F5D46] text-white text-sm font-semibold hover:bg-[#234735]"
                  >
                    <Send className="w-4 h-4" />
                    Открыть диалог в @lrlllq
                  </a>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] px-5 py-3 rounded-[4px] bg-[#2F5D46] text-white text-sm font-semibold hover:bg-[#234735] transition-colors cursor-pointer"
                  >
                    Подготовить смету
                  </button>
                  <a
                    href={directTgHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 py-3 rounded-[4px] border border-[#1C201B] text-sm font-semibold text-[#1C201B] inline-flex items-center justify-center gap-2 hover:bg-[#F5F3EE] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#2F5D46]" />
                    В @lrlllq
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C201B] text-[#E6E2D8] py-14 border-t border-[#2E342D]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-3">
            <span className="font-display text-2xl font-semibold block text-white">
              Северный Контур
            </span>
            <p className="text-sm text-[#A5AAA3] flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#C68B65] shrink-0 mt-0.5" />
              <span>Производство и инженерный центр: Москва / Санкт-Петербург, доставка домокомплектов по всей РФ</span>
            </p>
            <p className="text-xs text-[#878D85]">Ежедневно с 09:00 до 20:00 (выезд на участки по согласованию)</p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-sm font-semibold text-[#C68B65] mb-3">
              Навигация по проектам
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a href="#catalog" className="text-[#D5D1C7] hover:text-white py-1">Каталог проектов</a>
              <a href="#calculator" className="text-[#D5D1C7] hover:text-white py-1">Калькулятор сметы</a>
              <a href="#cases" className="text-[#D5D1C7] hover:text-white py-1">Сданные объекты</a>
              <a href="#tech" className="text-[#D5D1C7] hover:text-white py-1">Конструктив стены</a>
              <a href="#process" className="text-[#D5D1C7] hover:text-white py-1">Этапы стройки</a>
              <a href="#faq" className="text-[#D5D1C7] hover:text-white py-1">Частые вопросы</a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#C68B65]">
              Прямая связь с инженером
            </p>
            <a
              href="tel:+79019500988"
              className="flex items-center gap-2 text-lg font-semibold text-white hover:text-[#C68B65] tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C68B65]" />
              +7 (901) 950-09-88
            </a>
            <a
              href="https://t.me/lrlllq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-[4px] bg-[#2F5D46] text-white text-sm font-medium hover:bg-[#3B7357] transition-colors"
            >
              <Send className="w-4 h-4" />
              Написать в Telegram @lrlllq
            </a>
            <p className="flex items-center gap-2 text-xs text-[#9EA49D] pt-1">
              <Mail className="w-3.5 h-3.5" />
              <span>Расчет сметы и чертежи отправляем в личный диалог</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
