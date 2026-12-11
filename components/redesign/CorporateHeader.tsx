"use client"

import { useState } from "react"
import Image from "next/image"
import { Activity, ArrowUpRight, Bot, ChevronDown, Gift, Instagram, Menu, Phone, Send, Sparkles, X } from "lucide-react"
import { siteContacts } from "@/lib/site-data"

const links = [
  ["Akademiya", "academy"],
  ["Kurslar", "courses"],
  ["Prop hisoblar", "prop-accounts"],
  ["Natijalar", "results"],
  ["Aloqa", "contact"],
] as const

export default function CorporateHeader() {
  const [open, setOpen] = useState(false)
  const [phoneDropdown, setPhoneDropdown] = useState(false)

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      {/* Top Marketing / Free Lessons Lead-Magnet Bar */}
      <div className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 px-3 py-2 text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between text-xs sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 truncate font-semibold">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
              <Gift className="h-3 w-3" />
            </span>
            <span className="truncate">
              <strong className="text-white">YANGI YIL AKSIYASI:</strong> 1+1 Prop hisob va sovg‘ali o‘quv kurslari!
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={siteContacts.promoSiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-black text-red-700 shadow-sm transition hover:bg-red-50"
            >
              <Sparkles className="h-3 w-3" />
              <span>Aksiyaga o‘tish</span>
            </a>
            <a
              href={siteContacts.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-bold text-white transition hover:bg-white hover:text-red-800 sm:inline-flex"
            >
              <Send className="h-3 w-3" />
              <span>Telegram</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex shrink-0 items-center gap-3"
          aria-label="Bosh sahifaga qaytish"
        >
          <Image
            src="/images/xorazm-logo-cropped.png"
            alt="Xorazm Forex"
            width={64}
            height={64}
            priority
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div className="hidden whitespace-nowrap text-left sm:block">
            <strong className="block text-base font-black leading-none tracking-tight text-slate-950 xl:text-lg">
              XORAZM FOREX
            </strong>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-red-700">
              Trading Academy
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Asosiy navigatsiya">
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className="whitespace-nowrap text-sm font-bold text-slate-600 transition hover:text-red-700"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {/* AI Terminal Icon Button + Hover Tooltip */}
          <div className="group relative hidden md:block">
            <a
              href={siteContacts.terminalUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="AI Treyder Terminali"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <Activity className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
              </span>
            </a>
            <div className="pointer-events-none absolute right-0 top-full z-50 mt-2.5 w-56 translate-y-1 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-xl transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-slate-900">AI Treyder Terminali</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-red-700" />
              </div>
              <p className="mt-1 text-[11px] leading-4 text-slate-500">
                Jonli grafik, AI bozor xulosasi va savdo signallari
              </p>
            </div>
          </div>

          {/* Telegram AI Bot Icon Button + Hover Tooltip */}
          <div className="group relative hidden md:block">
            <a
              href={siteContacts.telegramAiBot}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram AI Bot"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50/80 text-red-700 transition hover:border-red-300 hover:bg-red-100"
            >
              <Bot className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-red-600" />
              </span>
            </a>
            <div className="pointer-events-none absolute right-0 top-full z-50 mt-2.5 w-52 translate-y-1 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-xl transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="block text-xs font-black text-red-700">Telegram AI Bot</span>
              <p className="mt-1 text-[11px] leading-4 text-slate-500">
                24/7 tariflar ma’lumoti va hisoblar xaridi
              </p>
            </div>
          </div>

          {/* Phone Dropdown Desktop */}
          <div className="relative hidden xl:block">
            <button
              onClick={() => setPhoneDropdown(!phoneDropdown)}
              onBlur={() => setTimeout(() => setPhoneDropdown(false), 200)}
              className="flex h-10 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-bold text-slate-800 transition hover:border-red-200 hover:bg-red-50/50"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-red-700" />
              <span>{siteContacts.officePhones[0].number}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </button>

            {phoneDropdown && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
                <p className="px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  O‘quv masalalari / Ofis
                </p>
                {siteContacts.officePhones.map((phone) => (
                  <a
                    key={phone.number}
                    href={`tel:${phone.raw}`}
                    className="flex items-center justify-between rounded-xl p-2 font-bold text-slate-800 hover:bg-red-50 hover:text-red-700"
                  >
                    <span>{phone.number}</span>
                    <span className="text-[10px] font-semibold text-slate-400">Ofis</span>
                  </a>
                ))}
                <div className="my-2 border-t border-slate-100" />
                <p className="px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-red-700">
                  Prop hisoblar bo‘yicha
                </p>
                <a
                  href={`tel:${siteContacts.propManagerPhone.raw}`}
                  className="flex items-center justify-between rounded-xl bg-red-50/70 p-2 font-black text-red-800 hover:bg-red-100"
                >
                  <span>{siteContacts.propManagerPhone.number}</span>
                  <span className="text-[10px] uppercase text-red-700 font-extrabold">Prop Menedjer</span>
                </a>
              </div>
            )}
          </div>

          {/* Direct CTA */}
          <button
            onClick={() => goTo("courses")}
            className="hidden h-10 whitespace-nowrap rounded-xl bg-red-700 px-5 text-sm font-bold text-white shadow-md shadow-red-700/20 transition hover:bg-red-800 sm:inline-flex sm:items-center"
          >
            Kursni tanlash
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen((value) => !value)}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-800 lg:hidden"
            aria-expanded={open}
            aria-label="Mobil menyu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="mobile-menu-enter max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-5 shadow-2xl lg:hidden">
          {/* New Year Promo CTA in Mobile */}
          <a
            href={siteContacts.promoSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="mb-3 flex items-center justify-between rounded-2xl bg-red-700 p-4 text-white shadow-lg shadow-red-900/20"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
                <Gift className="h-5 w-5" />
              </span>
              <div>
                <strong className="block text-sm font-black">YANGI YIL AKSIYASI</strong>
                <span className="text-xs text-red-100">1+1 Prop &amp; Sovg‘ali kurslar</span>
              </div>
            </div>
            <Sparkles className="h-5 w-5 text-white" />
          </a>

          {/* Telegram AI Bot in Mobile */}
          <a
            href={siteContacts.telegramAiBot}
            target="_blank"
            rel="noreferrer"
            className="mb-3 flex items-center justify-between rounded-2xl border border-red-200 bg-red-50/80 p-4 text-slate-900 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white shadow-md shadow-red-700/20">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <strong className="block text-sm font-black text-red-700">TELEGRAM BOT</strong>
                  <span className="rounded bg-red-700 px-1.5 py-0.2 text-[9px] font-black text-white">24/7 ONLINE</span>
                </div>
                <span className="text-xs text-slate-600 block">Tariflar ma’lumoti va hisoblar xaridi</span>
              </div>
            </div>
            <span className="rounded-xl bg-red-700 px-3 py-1.5 text-xs font-black text-white shadow-sm transition hover:bg-red-800">
              O‘tish →
            </span>
          </a>

          {/* Quick Lead-Magnet in Mobile */}
          <a
            href={siteContacts.telegramChannel}
            target="_blank"
            rel="noreferrer"
            className="mb-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-sky-600 to-sky-700 p-4 text-white shadow-lg shadow-sky-600/20"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Gift className="h-5 w-5" />
              </span>
              <div>
                <strong className="block text-sm font-black">BEPUL DARSLIKLAR</strong>
                <span className="text-xs text-sky-100">Telegram kanalimizda o‘rganing</span>
              </div>
            </div>
            <Send className="h-5 w-5" />
          </a>

          {/* Nav Links */}
          <div className="space-y-1">
            {links.map(([label, id]) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className="block w-full rounded-xl px-4 py-3 text-left font-bold text-slate-700 transition hover:bg-red-50 hover:text-red-700"
              >
                {label}
              </button>
            ))}
            <a
              href={siteContacts.terminalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <span className="flex items-center gap-2.5">
                <Activity className="h-4 w-4 text-red-700" />
                <span>AI Treyder Terminali</span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700">
                  WEB
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          </div>

          {/* Phone Numbers block in Mobile */}
          <div className="mt-5 space-y-3 border-t border-slate-200 pt-5">
            <div>
              <p className="px-2 text-[11px] font-black uppercase tracking-wider text-slate-400">
                O‘quv masalalari / Ofis raqamlari
              </p>
              <div className="mt-2 space-y-2">
                {siteContacts.officePhones.map((phone) => (
                  <a
                    key={phone.number}
                    href={`tel:${phone.raw}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 transition hover:border-red-200 hover:bg-red-50"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-red-700" />
                      {phone.number}
                    </span>
                    <span className="text-xs text-slate-500">Ofis</span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="px-2 text-[11px] font-black uppercase tracking-wider text-red-700">
                Prop trading hisoblari
              </p>
              <a
                href={`tel:${siteContacts.propManagerPhone.raw}`}
                className="mt-2 flex items-center justify-between rounded-xl border-2 border-red-300 bg-red-50 px-4 py-3.5 text-sm font-black text-red-900 transition hover:bg-red-100"
              >
                <span className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-red-700" />
                  {siteContacts.propManagerPhone.number}
                </span>
                <span className="rounded-full bg-red-700 px-2.5 py-0.5 text-[10px] uppercase text-white font-extrabold">
                  PROP MENEDJER
                </span>
              </a>
            </div>

            {/* Social Channels */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={siteContacts.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 p-3 text-sm font-bold text-slate-700 transition hover:bg-pink-50 hover:text-pink-700"
              >
                <Instagram className="h-4 w-4 text-pink-600" />
                <span>Instagram</span>
              </a>
              <a
                href={siteContacts.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 p-3 text-sm font-bold text-slate-700 transition hover:bg-sky-50 hover:text-sky-700"
              >
                <Send className="h-4 w-4 text-sky-600" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
