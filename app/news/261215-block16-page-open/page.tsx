"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CUSTOM_STYLES } from "@/styles/custom";
import Image from "next/image";
import Link from "next/link";

export default function Block16PageOpenNews() {
  const getTagStyle = (tag: string) => {
    const tagStyles: { [key: string]: string } = {
      Latest: "bg-red-100 text-red-800 border-red-200",
      Conference: "bg-blue-100 text-blue-800 border-blue-200",
      Event: "bg-purple-100 text-purple-800 border-purple-200",
    };
    return tagStyles[tag] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  const articleTags = ["Conference", "Event", "Latest"];

  return (
    <main className="min-h-screen bg-white w-screen">
      <Header />

      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <Image
              src="/images/Logo/BGIN_horizontal_01_black.png"
              alt="BGIN Logo"
              width={300}
              height={100}
              className="mx-auto mb-6"
            />
            <div className="flex justify-center items-center gap-2 mb-4 flex-wrap">
              {articleTags.map((tag) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getTagStyle(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className={`${CUSTOM_STYLES.TITLE.CENTER} text-black mb-4`}>
              Block 16 Event Page Is Now Open
            </h1>
            <p className="text-gray-600 text-sm mb-4">
              December 15, 2026, Blockchain Governance Initiative Network (BGIN)
            </p>
          </div>

          <div className="mb-8">
            <Image
              src="/images/Events/venue/Shibuya_Crossing.jpeg"
              alt="Shibuya, Tokyo"
              width={800}
              height={400}
              className="w-full rounded-lg shadow-lg"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>

      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              <strong>December 15, 2026</strong> — BGIN has opened the event page for{" "}
              <strong>Block #16</strong>, to be held in <strong>Shibuya, Tokyo</strong> on{" "}
              <strong>February 26–27, 2027</strong>.
            </p>

            <h2 className={`${CUSTOM_STYLES.SUBTITLE} text-black mt-12 mb-6`}>
              Venue
            </h2>
            <p className={`${CUSTOM_STYLES.DESCRIPTION} text-gray-700 mb-6`}>
              Block 16 returns to <strong>Shibuya Parco DG Bldg. (18th Floor)</strong> — the same
              venue as Block 12 and Block 14. The meeting will be hybrid; remote participation will
              be available.
            </p>

            <h2 className={`${CUSTOM_STYLES.SUBTITLE} text-black mt-12 mb-6`}>
              What&apos;s next
            </h2>
            <ul className="list-disc pl-6 space-y-3 mb-8">
              <li className={`${CUSTOM_STYLES.DESCRIPTION} text-gray-700`}>
                Program details will be posted as working-group sessions are confirmed.
              </li>
              <li className={`${CUSTOM_STYLES.DESCRIPTION} text-gray-700`}>
                Registration (Eventbrite and USDC) will open closer to the event.
              </li>
              <li className={`${CUSTOM_STYLES.DESCRIPTION} text-gray-700`}>
                A Japanese page is available alongside the English event page.
              </li>
            </ul>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-10">
              <p className="text-blue-900 font-semibold mb-3">Event pages</p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/events/20270226-block16"
                  className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  English event page →
                </Link>
                <Link
                  href="/events/20270226-block16/jp"
                  className="inline-flex items-center px-5 py-2.5 bg-white text-blue-700 border border-blue-600 rounded-lg hover:bg-blue-50 font-semibold"
                >
                  日本語ページ →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
