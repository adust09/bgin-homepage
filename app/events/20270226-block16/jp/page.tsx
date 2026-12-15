"use client";
/* eslint-disable react/no-unescaped-entities */
import React, { useState, useEffect } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import "@/styles/block13.css";


export default function Block16PageJP() {
  const getDefaultDay = (): 'day1' | 'day2' => {
    const today = new Date();
    const todayJST = new Date(today.toLocaleString("en-US", { timeZone: "Asia/Tokyo" }));
    const year = todayJST.getFullYear();
    const month = todayJST.getMonth(); // 0-indexed (February = 1)
    const day = todayJST.getDate();

    if (year === 2027 && month === 1) {
      if (day === 26) return 'day1';
      if (day === 27) return 'day2';
    }
    return 'day1';
  };

  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>(getDefaultDay());

  const heroImages = [
    "/images/Events/venue/Shibuya_Crossing.jpeg",
    "/images/Events/venue/Shibuya_DG_Building.jpeg",
    "/images/Events/venue/DragonGate_RoomA.jpg",
    "/images/Events/venue/session_photo_1.jpeg",
    "/images/Events/venue/DragonGate_RoomB.jpeg",
  ];
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev: number) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Program timetable data (TBD)
  const day1Sessions = [
    { time: "09:00 - 09:20", title: "オープニング・プレナリー", room: "TBD", summary: "TBD" },
    { time: "09:20 - 10:50", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "09:20 - 10:50", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "11:00 - 12:30", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "11:00 - 12:30", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "12:30 - 13:30", title: "昼食休憩", room: "", summary: "" },
    { time: "13:30 - 15:00", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "13:30 - 15:00", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "15:00 - 15:30", title: "コーヒー休憩", room: "", summary: "" },
    { time: "15:30 - 17:00", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "15:30 - 17:00", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "17:00 -", title: "ネットワーキング・レセプション", room: "TBD", summary: "TBD" },
  ];

  const day2Sessions = [
    { time: "09:00 - 09:20", title: "オープニング", room: "TBD", summary: "TBD" },
    { time: "09:20 - 10:50", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "09:20 - 10:50", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "11:00 - 12:30", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "11:00 - 12:30", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "12:30 - 13:30", title: "昼食休憩", room: "", summary: "" },
    { time: "13:30 - 15:00", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "13:30 - 15:00", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "15:00 - 15:30", title: "コーヒー休憩", room: "", summary: "" },
    { time: "15:30 - 17:00", title: "TBD", room: "Room A", summary: "TBD" },
    { time: "15:30 - 17:00", title: "TBD", room: "Room B", summary: "TBD" },
    { time: "17:00 -", title: "クロージング", room: "TBD", summary: "TBD" },
  ];

  const currentSessions = activeDay === 'day1' ? day1Sessions : day2Sessions;

  // Group sessions by time
  const sessionsByTime: Record<string, typeof day1Sessions> = {};
  currentSessions.forEach(session => {
    if (!sessionsByTime[session.time]) {
      sessionsByTime[session.time] = [];
    }
    sessionsByTime[session.time].push(session);
  });

  return (
    <main className="block13-page min-h-screen bg-white w-screen">
      <Header />

      {/* Hero Section */}
      <section id="registration" className="block13-hero" style={{ position: 'relative' }}>
        <div className="absolute inset-0" style={{ zIndex: 1, pointerEvents: 'none' }}>
          {heroImages.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={index === 0 ? "渋谷、東京" : `BGIN Block 16 - 画像 ${index + 1}`}
              fill
              className={`object-cover transition-opacity duration-1000 ${
                index === currentHeroImage ? 'opacity-100' : 'opacity-0'
              }`}
              priority={index === 0}
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40" style={{ zIndex: 2, pointerEvents: 'none' }}></div>
        <div className="block13-hero-content" style={{ position: 'relative', zIndex: 50 }}>
          <h1>BGIN Block 16</h1>
          <p>2027年2月26日–27日 | 渋谷、東京</p>
          <p className="text-lg md:text-xl font-semibold text-white drop-shadow-md mt-2 flex items-center justify-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white border-2 border-white/80" style={{ backgroundColor: 'rgba(0,0,0,0.65)' }}>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              ハイブリッド開催 — リモート参加可能
            </span>
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-3" style={{ position: 'relative', zIndex: 51, pointerEvents: 'auto' }}>
              <a href="#participation" className="block13-btn-primary inline-flex items-center gap-2">
                登録開始準備中
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.58325 11H17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 4.58325L17.4167 10.9999L11 17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#stablecoin-payment" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white shadow-md hover:shadow-lg transition-all border-2 border-[#1e5fa8] hover:bg-[#1e5fa8]" style={{ backgroundColor: '#2775CA' }}>
                <Image src="/images/Events/usdc-logo.svg" alt="USDC" width={28} height={28} className="flex-shrink-0" />
                USDCで登録
              </a>
            </div>
            <Link
              href="/events/20270226-block16"
              className="bg-white text-blue-600 px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors"
              style={{ position: 'relative', zIndex: 51, pointerEvents: 'auto' }}
            >
              English
            </Link>
          </div>
        </div>
      </section>

      {/* Hybrid / Remote participation banner */}
      <section className="py-4 px-4 border-b-2 shadow-md" style={{ backgroundColor: '#0f766e', borderColor: '#0d9488' }} aria-label="参加形式">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3 text-center text-white">
          <span className="font-bold text-lg md:text-xl uppercase tracking-wide flex items-center gap-2">
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            ハイブリッド開催
          </span>
          <span className="text-teal-200" style={{ color: '#99f6e4' }}>|</span>
          <span className="text-base md:text-lg">
            <strong>リモート参加が可能です。</strong> オンラインでご参加いただけます。接続方法（Zoom等）は登録者にイベント前に別途お送りします。
          </span>
        </div>
      </section>

      {/* What's New */}
      <section className="text-white py-4 px-4 border-b-2 border-[#1e5fa8]" style={{ backgroundColor: '#2775CA' }}>
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="font-bold text-lg md:text-xl uppercase tracking-wide">What&apos;s New</span>
          <span className="text-white/90">|</span>
          <span className="text-base md:text-lg">
            <strong>USDC登録は近日公開予定です。</strong> Block 16の登録を<strong>Ethereum上のUSDC</strong>（ステーブルコイン）でCoinbase Commerceから行えるようにする予定です。
          </span>
          <a href="#stablecoin-payment" className="inline-flex items-center gap-2 font-semibold underline hover:no-underline ml-1 px-3 py-1.5 rounded-lg border border-white/50 bg-white/30 hover:bg-white/40 transition-colors text-white">
            <Image src="/images/Events/usdc-logo.svg" alt="USDC" width={22} height={22} className="flex-shrink-0" />
            USDCで支払う
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </a>
        </div>
      </section>

      {/* Jump to section links */}
      <nav className="sticky top-0 z-30 bg-gray-100 border-b border-gray-200 py-3 px-4 shadow-sm" aria-label="Jump to section">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <a href="#what-is-block-meeting" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">Block Meetingとは</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#program" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">プログラム</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#critical-projects" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">主要研究プロジェクト</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#stablecoin-payment" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">ステーブルコイン</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#related-events" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">関連イベント</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#access-venue" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">アクセス・会場</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#sponsors" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">スポンサー・パートナー</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#contributions" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">参加費免除</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#participation" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">対象参加者</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#past-events" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">過去のBGIN Block Meetings</a>
          <span className="text-gray-500" aria-hidden="true">|</span>
          <a href="#registration" className="text-sm font-medium text-gray-700 hover:text-blue-600 px-3 py-1.5 rounded-md hover:bg-white transition-colors">登録</a>
        </div>
      </nav>

      {/* What is Block Meeting Section */}
      <section id="what-is-block-meeting" className="block13-section bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Block Meetingとは</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  <strong className="text-blue-700">BGIN Block Meetings</strong>は、開発者、規制当局、企業、研究者、市民社会が集まり、ブロックチェーン・ガバナンスの枠組みを前進させるためのマルチステークホルダー会議です。
                </p>
                <p className="text-lg leading-relaxed">
                  これらの会合は、普段なかなか協働しない多様な関係者が、パーミッションレスなブロックチェーン生態系におけるアイデンティティ、プライバシー、鍵管理、ガバナンスの課題について議論できる<strong className="text-indigo-700">共通の対話の場</strong>を提供します。
                </p>
                <p className="text-lg leading-relaxed">
                  Block Meetingsは、ワーキンググループ、重要プロジェクトの議論、協働による問題解決を通じて<strong className="text-purple-700">具体的な成果</strong>を生み出し、ブロックチェーン技術の将来を形づくります。
                </p>
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-5 text-white shadow-lg">
                  <div className="flex items-start gap-3 mb-3">
                    <svg className="w-6 h-6 text-yellow-300 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <h3 className="text-xl font-bold mb-2">標準を成果物とする実務者会議</h3>
                      <p className="text-white leading-relaxed">
                        Block Meetingsは、<strong>標準を成果物として生み出す実務者会議</strong>です。BGINを通じて、政府や産業が世界で参照するISO TC307のような国際標準への重要な踏み台となる標準を開発します。
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600 mt-6">
                  <p className="text-base font-semibold text-gray-800 mb-2">参加する意義:</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>世界のリーダーとともにブロックチェーン・ガバナンスの将来を形づくる</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>各国の規制当局、開発者、産業の専門家とネットワークを築く</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>現実の課題に取り組む重要プロジェクトに貢献する</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-6 shadow-md text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">マルチステークホルダー</h3>
                <p className="text-sm text-gray-600">あらゆる分野からの多様な視点</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">グローバル・ネットワーク</h3>
                <p className="text-sm text-gray-600">国際的な協働</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">成果志向</h3>
                <p className="text-sm text-gray-600">具体的な成果と解決策</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">包摂的</h3>
                <p className="text-sm text-gray-600">すべての関係者に開かれた場</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="block13-section-container">
        {/* Program Section */}
        <section id="program" className="block13-section">
          <h2 className="block13-section-title">プログラム</h2>
          <div className="mb-6">
            <p className="text-gray-700 mb-4">
              <strong>参加費免除あり:</strong> 文書による貢献を提出し、Block 16で発表する貢献者は登録費が全額免除されます。
              {" "}
              <a href="#contributions" className="text-blue-600 hover:text-blue-800 underline font-semibold">貢献プロセスと申請方法について詳しく見る →</a>
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">注: プログラムは暫定です</h3>
              <p className="text-blue-700">
                以下のプログラムは暫定であり、変更される可能性があります。最終アジェンダは開催日近くに公開します。SNSでもご確認ください:
                <a href="https://twitter.com/bgin_global" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900 ml-1">X (Twitter)</a> |
                <a href="https://www.linkedin.com/company/blockchain-governance-initiative-network/" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900 ml-1">LinkedIn</a>
              </p>
            </div>
          </div>

          {/* Day Tabs */}
          <div id="detailed-program" className="block13-tabs scroll-mt-20">
            {[
              { key: 'day1' as const, label: '2月26日' },
              { key: 'day2' as const, label: '2月27日' }
            ].map((day) => (
              <button
                key={day.key}
                onClick={() => setActiveDay(day.key)}
                className={`block13-tab ${activeDay === day.key ? 'active' : ''}`}
              >
                {day.label}
              </button>
            ))}
          </div>

          <p className="text-sm text-gray-500 mb-6">
            {activeDay === 'day1' ? 'Day 1 – 2027年2月26日' : 'Day 2 – 2027年2月27日'}
          </p>

          {/* Program Content */}
          <div className="space-y-6">
            {Object.entries(sessionsByTime).map(([time, sessions]) => (
              <div key={time} className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2">{time}</h3>
                <div className="space-y-2">
                  {sessions.map((session, idx) => {
                    const isBreak = session.title === '昼食休憩' || session.title === 'コーヒー休憩';
                    return (
                      <div key={idx} className={`block13-session-card ${isBreak ? 'bg-gray-50' : ''}`}>
                        <div className="flex flex-row justify-between items-start">
                          <div className="flex items-center gap-2 flex-grow">
                            <h3 className="block13-session-title">{session.title}</h3>
                          </div>
                          {session.room && (
                            <div className="flex items-center gap-2 ml-3 flex-shrink-0">
                              <span className="text-sm text-gray-600 font-medium">{session.room}</span>
                            </div>
                          )}
                        </div>
                        {session.summary && !isBreak && (
                          <p className="text-sm text-gray-500 mt-1">{session.summary}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Research Projects Section */}
        <section id="critical-projects" className="block13-section">
          <h2 className="block13-section-title">主要研究プロジェクト</h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">近日公開</h3>
            <p className="text-blue-700">
              Block 16の主要研究プロジェクトは現在計画中です。詳細は開催日近くに発表します。
            </p>
          </div>
          <div className="text-center mt-8 space-y-4">
            <Link href="#critical-projects" className="block13-btn-primary inline-block">
              ミーティングレポート（開催後）
            </Link>
            <div>
              <Link href="/publications" className="block13-btn-secondary">
                過去の出版物をすべて見る
              </Link>
            </div>
          </div>
        </section>

        {/* Stablecoin Payment Initiative Section */}
        <section id="stablecoin-payment" className="block13-section scroll-mt-24">
          <h2 className="block13-section-title">ステーブルコイン決済の取り組み</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 p-6 mb-6">
            <p className="text-gray-700 max-w-3xl mb-4">
              日本、米国その他の法域でステーブルコイン規制が整備されたことを踏まえ、
              BGINは登録費およびイベント・スポンサー費をステーブルコイン（<strong>Ethereum上のUSDC</strong>）で受け付けることとしました。この取り組みは
              現実のブロックチェーン・ガバナンスの場面における規制枠組みの実践的な適用を示します。
            </p>
            <div className="rounded-lg p-4 mb-4 border-2 border-[#2775CA]/30 bg-[#2775CA]/5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Image src="/images/Events/usdc-logo.svg" alt="USDC" width={24} height={24} className="flex-shrink-0" />
                <span style={{ color: '#1e5fa8' }}>USDCで登録（近日公開）</span>
              </h3>
              <p className="text-gray-700 text-sm mb-3">
                Coinbase Commerce経由の<strong>Ethereum上のUSDC</strong>による登録は、開催日近くに利用可能になる予定です。チケット種別はEventbriteと同じです。
              </p>
              <p className="text-sm font-semibold mb-3" style={{ color: '#1e5fa8' }}>
                重要: 受付はEthereumネットワーク上のUSDCのみです。
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
                登録開始後、USDC決済リンクをここに掲載します。
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Block 16でのステーブルコイン決済</h3>
              <p className="text-blue-800 text-sm">
                Block 16でも、BGINは登録費およびスポンサー貢献について<strong>Ethereum上のUSDC</strong>によるステーブルコイン決済を継続します（Block 14・Block 15に続く取り組み）。国際的なガバナンスの文脈におけるステーブルコイン決済の実践を示すものです。
              </p>
            </div>
          </div>
        </section>

        {/* Related Events Section */}
        <section id="related-events" className="block13-section">
          <h2 className="block13-section-title">関連イベント</h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">近日公開</h3>
            <p className="text-blue-700">
              Block 16の関連イベントは開催日近くに発表します。
            </p>
          </div>
        </section>

        {/* Access & Venue Information */}
        <section id="access-venue" className="block13-section">
          <h2 className="block13-section-title">アクセス・会場</h2>
          <div className="block13-venue-grid">
            <div>
              <h4 className="font-semibold mb-2">場所</h4>
              <p className="text-gray-600 mb-4">
                Shibuya Parco DG Bldg.<br/>
                18th Floor<br/>
                Shibuya, Tokyo, Japan
              </p>

              <h4 className="font-semibold mb-2 mt-6">住所</h4>
              <p className="text-sm text-gray-600 mb-4">
                15-1 Udagawa-cho, Shibuya-ku<br/>
                Tokyo 150-0042, Japan
              </p>

              <h4 className="font-semibold mb-2 mt-6">主な会場</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><strong>Room A</strong> - 本セッション</li>
                <li><strong>Room B</strong> - 本セッション</li>
                <li><strong>Open Space</strong> - TBD</li>
              </ul>

              <p className="text-sm text-gray-600 mt-4 italic">
                Block 12・Block 14と同じ会場
              </p>

              <div className="mt-6">
                <Link
                  href="/events/20270226-block16/jp/access"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  詳細なアクセス情報を見る
                </Link>
              </div>
            </div>
            <div className="block13-map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.5!2d139.6993!3d35.6621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188ca82a94fa3b%3A0x6b0458b11c0bb3d4!2sDigital%20Garage!5e0!3m2!1sen!2sjp!4v1736426543210!5m2!1sen!2sjp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-lg"
              ></iframe>
            </div>
          </div>
        </section>

        {/* Sponsors & Partners */}
        <section id="sponsors" className="block13-section">
          <h2 className="block13-section-title text-center">スポンサー・パートナー</h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">近日公開</h3>
            <p className="text-blue-700 text-center">
              Block 16のスポンサー・パートナーは現在調整中です。スポンサーにご関心のある方は{" "}
              <a href="mailto:bgin_admin@bg2x.org" className="text-blue-800 font-semibold hover:underline">
                bgin_admin@bg2x.org
              </a>
            </p>
          </div>
        </section>

        {/* Contribution & Fee Waiver Section */}
        <section id="contributions" className="block13-section">
          <h2 className="block13-section-title">発表をご希望の方へ</h2>
          <div className="bg-[#688ff5] text-white rounded-lg p-6 mb-6">
            <p>
              BGINは協働による標準化プロセスに従います。<strong>文書による貢献を提出し、Block 16で発表する貢献者は登録費が全額免除されます。</strong>
            </p>
          </div>

          <div className="block13-grid block13-grid-2">
            <div className="block13-card">
              <h3 className="text-xl font-bold font-FamiljenGrotesk mb-4">BGINセッションの進め方</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">基礎文書</h4>
                  <p className="text-gray-600 text-sm">セッションチェアが、協働の基礎となる標準草案と議論資料を提供します。</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">文書による貢献</h4>
                  <p className="text-gray-600 text-sm">セッション前に、追加・修正・代替案などを文書で提案します。</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">レビューと発表</h4>
                  <p className="text-gray-600 text-sm">セッションチェアが提出物を確認し、内容が実質的であれば、BGINコミュニティでの現地発表を依頼します。</p>
                </div>
                <div className="border-l-4 border-gray-400 pl-4 py-2 mt-4">
                  <p className="text-sm text-gray-700">
                    <strong>スケジュール:</strong> 参加者の事前レビューのため、貢献の締切はセッション約1週間前です。
                  </p>
                </div>
              </div>
            </div>

            <div className="block13-card">
              <h3 className="text-xl font-bold font-FamiljenGrotesk mb-4">参加費免除のための貢献提出</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center min-w-[32px] w-8 h-8 rounded-full bg-[#688ff5] text-white text-sm font-semibold flex-shrink-0">1</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">ワーキンググループ・チェアに連絡</h4>
                    <p className="text-gray-600 text-sm">関連WGチェアに貢献の意向を伝えてください。WGチェアがわからない、または質問がある場合は、<a href="https://bgin.discourse.group/t/onboarding-guide/130/2" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Discourseに参加して問い合わせてください（オンボーディング案内）</a>。</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center min-w-[32px] w-8 h-8 rounded-full bg-[#688ff5] text-white text-sm font-semibold flex-shrink-0">2</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">文書貢献を提出</h4>
                    <p className="text-gray-600 text-sm">文書をメールで提出し、<a href="mailto:bgin_admin@bg2x.org" className="text-blue-600 hover:underline">bgin_admin@bg2x.org</a> をCCに入れてください。</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center min-w-[32px] w-8 h-8 rounded-full bg-[#688ff5] text-white text-sm font-semibold flex-shrink-0">3</span>
                  <div>
                    <h4 className="font-semibold text-gray-800">100%割引コードを受け取る</h4>
                    <p className="text-gray-600 text-sm">Block 16登録用の全額免除コードを受け取ります。</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t">
                <a
                  href="https://bgin.discourse.group"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block13-btn-secondary"
                >
                  Discourseフォーラムで議論に参加
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="participation" className="block13-section">
          <div className="block13-card bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12">
            <h2 className="block13-section-title">参加対象</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold font-FamiljenGrotesk mb-4">こんな方に:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <span><strong>規制当局・政策立案者:</strong> ブロックチェーン・ガバナンスの枠組みを形づくる</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <span><strong>技術者:</strong> 技術標準の策定に貢献する</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <span><strong>産業界リーダー:</strong> 規制環境を把握する</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <span><strong>研究者:</strong> 最先端の議論に参加する</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span><strong>学生:</strong> 専門家から学び、ネットワークを築く</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold font-FamiljenGrotesk mb-4">なぜ重要か:</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  ブロックチェーン・ガバナンスの意思決定が行われる主要な場に参加してください。皆さんの参加は、デジタル経済ネットワークの将来を形づくる国際標準に直結します。
                </p>
                <div className="bg-white rounded-xl p-6">
                  <h4 className="font-semibold mb-2">登録情報</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    登録は近日開始予定です。定員に限りがありますので、お早めにご登録ください。
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    カード（Eventbrite）または<a href="#stablecoin-payment" className="font-semibold underline hover:no-underline" style={{ color: '#2775CA' }}>Ethereum上のUSDC（ステーブルコイン）</a>で登録できます。
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    <strong>貢献者:</strong> <a href="#contributions" className="text-blue-600 hover:text-blue-800 underline">発表者向けの参加費免除があります</a>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#registration"
                      className="block13-btn-primary inline-flex items-center gap-2"
                    >
                      登録開始準備中
                      <svg width="18" height="18" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.58325 11H17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M11 4.58325L17.4167 10.9999L11 17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                    <a href="#stablecoin-payment" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-white shadow hover:shadow-md transition-all hover:bg-[#1e5fa8]" style={{ backgroundColor: '#2775CA' }}>
                      <Image src="/images/Events/usdc-logo.svg" alt="USDC" width={22} height={22} className="flex-shrink-0" />
                      USDCで登録
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Past BGIN Block Meetings */}
        <section id="past-events" className="block13-section">
          <h2 className="block13-section-title text-center">過去のBGIN Block Meetings</h2>
          <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
            これまでのBlock会議を通じた、グローバルなブロックチェーン・ガバナンス構築の歩み
          </p>
          <div className="block13-grid block13-grid-4">
            <div className="block13-card">
              <div className="block13-publication-image">
                <Image
                  src="/images/Events/block15/capitol-view-from-campus.jpg"
                  alt="Block 15"
                  width={200}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="block13-publication-content">
                <h4 className="block13-publication-title">BGIN Block 15</h4>
                <p className="block13-publication-summary">October 15–16, 2026 | Washington, D.C.</p>
                <Link href="/events/20261015-block15" className="text-blue-600 hover:text-blue-800 font-semibold">
                  詳しく見る →
                </Link>
              </div>
            </div>

            <div className="block13-card">
              <div className="block13-publication-image">
                <Image
                  src="/images/Events/Block5.jpeg"
                  alt="Block 14"
                  width={200}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="block13-publication-content">
                <h4 className="block13-publication-title">BGIN Block 14</h4>
                <p className="block13-publication-summary">March 1–2, 2026 | Shibuya, Tokyo</p>
                <Link href="/events/20260301-block14" className="text-blue-600 hover:text-blue-800 font-semibold">
                  詳しく見る →
                </Link>
              </div>
            </div>

            <div className="block13-card">
              <div className="block13-publication-image">
                <Image
                  src="/images/Events/Block3.jpeg"
                  alt="Block 13"
                  width={200}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="block13-publication-content">
                <h4 className="block13-publication-title">BGIN Block 13</h4>
                <p className="block13-publication-summary">October 15-17, 2025 | Washington, D.C.</p>
                <Link href="/events/20251015-block13" className="text-blue-600 hover:text-blue-800 font-semibold">
                  詳しく見る →
                </Link>
              </div>
            </div>

            <div className="block13-card">
              <div className="block13-publication-image">
                <Image
                  src="/images/Events/Block5.jpeg"
                  alt="Block 12"
                  width={200}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="block13-publication-content">
                <h4 className="block13-publication-title">BGIN Block 12</h4>
                <p className="block13-publication-summary">March 2-3, 2025 | Shibuya, Tokyo</p>
                <Link href="/events/20250302-block12" className="text-blue-600 hover:text-blue-800 font-semibold">
                  詳しく見る →
                </Link>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link href="/activities/block-conference" className="block13-btn-secondary">
              すべてのBlock Conferenceを見る
            </Link>
          </div>
        </section>

        {/* CTA Section - 議論に参加する */}
        <section className="block13-section">
          <div className="bg-white w-full flex-col flex items-center pb-16 h-fit px-4 xl:px-0">
            <div className="flex items-start h-fit max-w-5xl m-auto">
              <div className="flex-col flex items-start gap-2.5 py-16">
                <div className="bg-[#688ff5] w-full h-full flex flex-col-reverse lg:flex-row items-center gap-4 lg:gap-12 rounded-lg border border-white border-opacity-[0.5]">
                  <div className="flex-1 flex-col flex items-start gap-6 py-4 lg:py-12 pr-6 pl-12">
                    <div className="w-full flex-col flex items-start gap-6">
                      <div className="w-full flex-col flex items-start gap-2 text-white">
                        <div className="text-4xl leading-[50px] font-medium font-FamiljenGrotesk">議論に参加する</div>
                        <div className="text-lg leading-[19px] font-Inter">
                          BGIN Block 16で、ブロックチェーン・ガバナンスの将来づくりに参加してください。
                          世界中の規制当局、技術者、産業界リーダーとつながることができます。
                          コミュニティに参加し、最新動向を把握し、継続的な議論に加わってください。
                        </div>
                      </div>
                    </div>
                    <div>
                      <a
                        href="https://bgin.discourse.group/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white text-black px-6 py-3 font-medium hover:bg-gray-50 transition-all duration-300 hover:shadow-xl inline-flex items-center gap-2"
                        style={{borderRadius: '45px'}}
                      >
                        コミュニティに参加
                        <svg width="20" height="20" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M4.58325 11H17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M11 4.58325L17.4167 10.9999L11 17.4166" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
