'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/block13.css";

export default function Block16AccessPageJP() {
  return (
    <>
      <Header />
      <main className="block13-page min-h-screen bg-white w-screen">
        {/* Simple Header Section */}
        <div className="bg-white py-12 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <Link href="/events/20270226-block16/jp#access-venue" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Block 16に戻る
              </Link>
              <Link
                href="/events/20270226-block16/access"
                className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-100 transition-colors border border-blue-600"
              >
                English
              </Link>
            </div>
            <h1 className="text-4xl font-bold font-FamiljenGrotesk text-gray-900">アクセス・会場情報</h1>
            <p className="mt-2 text-xl text-gray-600">BGIN Block 16 | Shibuya Parco DG Bldg.</p>
          </div>
        </div>

        <div className="block13-section-container">
          {/* 会場概要 */}
          <section className="block13-section">
            <h2 className="block13-section-title">会場概要</h2>
            <div className="block13-card">
              <div className="mb-6">
                <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden">
                  <Image
                    src="/images/Events/venue/Shibuya_DG_Building.jpeg"
                    alt="Shibuya Parco DG Bldg."
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 flex items-center">
                <svg className="mr-2 h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Shibuya Parco DG Bldg.
              </h3>
              <p className="text-gray-700 mb-4">
                Shibuya Parco DG Bldg.<br />
                18th Floor<br />
                15-1 Udagawa-cho, Shibuya-ku<br />
                Tokyo 150-0042, Japan
              </p>

              <div className="mt-4 mb-4">
                <a
                  href="https://maps.app.goo.gl/iZc37UYCEVfbgGCt6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Google Mapsで見る
                </a>
              </div>

              <p className="text-sm text-gray-600 italic mb-4">
                Block 12・Block 14と同じ会場
              </p>

              <h4 className="font-semibold mb-2 mt-6">Event Venues</h4>
              <ul className="text-sm text-gray-600 space-y-2">
                <li><strong>Room A</strong> - Main Sessions</li>
                <li><strong>Room B</strong> - Main Sessions</li>
                <li><strong>Open Space</strong> - BGIN Agent Hack</li>
              </ul>
            </div>
          </section>

          {/* 地図 */}
          <section className="block13-section">
            <h2 className="block13-section-title">地図</h2>
            <div className="block13-card">
              <div className="mb-4">
                <p className="text-gray-700">
                  Shibuya Parco DG Bldg.は渋谷の中心部にあり、渋谷駅から容易にアクセスできます。
                </p>
              </div>
              <div className="relative w-full rounded-lg overflow-hidden shadow-lg" style={{ height: '500px' }}>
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

          {/* 交通アクセス */}
          <section className="block13-section">
            <h2 className="block13-section-title">交通アクセス</h2>
            <div className="block13-card">
              <h3 className="text-xl font-semibold mb-4">渋谷駅から</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">徒歩</h4>
                  <p className="text-gray-600">
                    渋谷駅（JR・東京メトロ・東急・京王）から徒歩約5分
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">利用可能な路線</h4>
                  <ul className="text-gray-600 space-y-1">
                    <li>• JR Yamanote Line, Saikyo Line, Shonan-Shinjuku Line</li>
                    <li>• Tokyo Metro Ginza Line, Hanzomon Line, Fukutoshin Line</li>
                    <li>• Tokyu Toyoko Line, Den-en-toshi Line</li>
                    <li>• Keio Inokashira Line</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">建物の位置</h4>
                  <p className="text-gray-600">
                    建物は渋谷パルコの複合施設内にあり、渋谷の主要ショッピングエリアに隣接しています。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Room Photos */}
          <section className="block13-section">
            <h2 className="block13-section-title">会場ルーム</h2>

            {/* Main Rooms Grid */}
            <div className="block13-grid block13-grid-2 mb-8">
              {/* Room A */}
              <div className="block13-card overflow-hidden">
                <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src="/images/Events/venue/DragonGate_RoomA.jpg"
                    alt="Room A"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Room A</h3>
                <p className="text-gray-600">本セッション</p>
              </div>

              {/* Room B */}
              <div className="block13-card overflow-hidden">
                <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src="/images/Events/venue/DragonGate_RoomB.jpeg"
                    alt="Room B"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Room B</h3>
                <p className="text-gray-600">本セッション</p>
              </div>

              {/* Open Space */}
              <div className="block13-card overflow-hidden">
                <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src="/images/Events/venue/DragonGate_RoomA.jpg"
                    alt="Open Space"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Open Space</h3>
                <p className="text-gray-600">BGIN Agent Hack</p>
              </div>
            </div>
          </section>

          {/* 周辺情報 */}
          <section className="block13-section">
            <h2 className="block13-section-title">周辺情報</h2>
            <div className="block13-card">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">レストラン・カフェ</h4>
                  <p className="text-gray-600 text-sm">
                    渋谷駅周辺には徒歩圏内に多くの飲食店があります。渋谷パルコ内にもレストランやカフェがあります。
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">ショッピング</h4>
                  <p className="text-gray-600 text-sm">
                    渋谷は東京有数のショッピングエリアで、百貨店、ブティック、娯楽施設が周辺にあります。
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">ホテル</h4>
                  <p className="text-gray-600 text-sm">
                    渋谷駅から徒歩圏内に複数のホテルがあり、海外からの参加者にも便利です。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 登録・支払い */}
          <section className="block13-section">
            <h2 className="block13-section-title">登録・支払い</h2>
            <div className="block13-card">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-blue-900 mb-2">登録開始準備中</h3>
                <p className="text-blue-800 text-sm">
                  EventbriteおよびUSDC（Ethereum）の支払いオプションは、登録開始後にここに掲載します。
                </p>
              </div>
              <p className="text-gray-700 text-sm">
                参加・スポンサーに関するお問い合わせ: <a href="mailto:bgin_admin@bg2x.org" className="text-blue-600 hover:underline">bgin_admin@bg2x.org</a>.
              </p>
            </div>
          </section>

          {/* Back to main page CTA */}
          <section className="block13-section">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Block 16に参加しませんか？</h2>
              <p className="text-gray-700 mb-6">
                登録は近日開始予定です。プログラムと会場の詳細はイベントページをご覧ください。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
                <Link
                  href="/events/20270226-block16/jp"
                  className="block13-btn-primary"
                >
                  Back to Event Page
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
