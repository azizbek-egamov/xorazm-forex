"use client"

import { useState } from "react"
import { Bot, Gift, Instagram, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react"
import { siteContacts } from "@/lib/site-data"

export default function FloatingLeadBar() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Expanded Quick Contacts Menu */}
      {expanded && (
        <div className="mb-1 flex w-80 flex-col gap-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-red-700">Tezkor aloqa & AI</span>
            <button
              onClick={() => setExpanded(false)}
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* New Year Promo Card inside Menu */}
          <a
            href={siteContacts.promoSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-red-800 via-red-700 to-rose-700 p-3 text-white shadow-md transition hover:brightness-105"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
              <Gift className="h-5 w-5" />
            </span>
            <div className="text-left">
              <strong className="block text-xs font-black">YANGI YIL AKSIYASI</strong>
              <span className="text-[11px] text-amber-200">1+1 Prop &amp; Sovg‘ali kurslar</span>
            </div>
          </a>

          {/* Telegram AI Bot - Highlighted Card */}
          <a
            href={siteContacts.telegramAiBot}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border-2 border-red-200 bg-red-50/70 p-3 text-slate-900 transition hover:bg-red-100/70 hover:border-red-300"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white shadow-md shadow-red-700/20">
              <Bot className="h-5 w-5" />
            </span>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <strong className="block text-xs font-black text-red-700">TELEGRAM BOT</strong>
                <span className="rounded bg-red-700 px-1.5 py-0.2 text-[9px] font-black text-white">24/7 ONLINE</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-tight mt-0.5">
                Tariflar ma’lumoti va hisoblar xaridi
              </p>
            </div>
          </a>

          {/* Telegram Free Courses */}
          <a
            href={siteContacts.telegramChannel}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 p-3 text-white transition hover:brightness-105"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <Gift className="h-5 w-5 text-amber-300" />
            </span>
            <div className="text-left">
              <strong className="block text-xs font-black">BEPUL DARSLIKLAR</strong>
              <span className="text-[11px] text-sky-100">Telegram kanalimizda</span>
            </div>
          </a>

          {/* Office Phone */}
          <a
            href={`tel:${siteContacts.officePhones[0].raw}`}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-bold text-slate-800 transition hover:bg-red-50 hover:text-red-700"
          >
            <span className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-red-700" />
              {siteContacts.officePhones[0].number}
            </span>
            <span className="text-[10px] text-slate-400">Ofis</span>
          </a>

          {/* Prop Manager */}
          <a
            href={`tel:${siteContacts.propManagerPhone.raw}`}
            className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50/70 p-2.5 text-xs font-black text-red-900 transition hover:bg-red-100"
          >
            <span className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-red-700" />
              {siteContacts.propManagerPhone.number}
            </span>
            <span className="text-[9px] uppercase font-extrabold text-red-700">Prop Menedjer</span>
          </a>

          {/* Instagram */}
          <a
            href={siteContacts.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl border border-slate-100 p-2 text-xs font-bold text-slate-700 transition hover:bg-pink-50 hover:text-pink-700"
          >
            <Instagram className="h-4 w-4 text-pink-600" />
            <span>Instagram: @xorazmforex.uz</span>
          </a>
        </div>
      )}

      {/* Main Floating Trigger Buttons */}
      <div className="flex items-center gap-2">
        {/* Telegram AI Bot Floating Direct Button */}
        <a
          href={siteContacts.telegramAiBot}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 rounded-full border-2 border-red-600 bg-white py-2.5 px-3.5 text-xs font-black text-red-700 shadow-xl shadow-red-900/10 transition duration-300 hover:scale-105 hover:bg-red-700 hover:text-white"
          title="Telegram AI Bot: Tariflar va Hisob xaridi"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600"></span>
          </span>
          <Bot className="h-4 w-4 text-red-700 group-hover:text-white transition group-hover:rotate-12" />
          <span>Telegram bot</span>
        </a>

        {/* New Year Promo Floating Direct Button */}
        <a
          href={siteContacts.promoSiteUrl}
          target="_blank"
          rel="noreferrer"
          className="group hidden items-center gap-2.5 rounded-full border-2 border-amber-300 bg-gradient-to-r from-red-800 via-red-700 to-rose-700 py-2.5 pl-3.5 pr-4 text-xs font-black text-white shadow-xl shadow-red-700/35 transition duration-300 hover:scale-105 md:inline-flex"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400"></span>
          </span>
          <Gift className="h-4 w-4 text-amber-300 transition group-hover:rotate-12" />
          <span>YANGI YIL AKSIYASI</span>
        </a>

        {/* Quick Menu Toggle Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-white shadow-2xl shadow-red-700/40 transition duration-300 hover:scale-110 hover:bg-red-800"
          aria-label="Tezkor aloqa"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex h-4 w-4 rounded-full bg-amber-400 text-[9px] font-black text-slate-950 items-center justify-center">!</span>
          </span>
          {expanded ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>
    </div>
  )
}

