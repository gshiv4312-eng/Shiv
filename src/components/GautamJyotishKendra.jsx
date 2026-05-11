import { useState } from "react";

export default function GautamJyotishKendra() {
  const [activeTab, setActiveTab] = useState("home");
  
  const services = [
    "Janam Kundli",
    "Rashifal",
    "Vivah Milan",
    "Numerology",
    "Vastu Tips",
    "Palm Reading",
  ];

  const rashis = [
    "मेष",
    "वृषभ",
    "मिथुन",
    "कर्क",
    "सिंह",
    "कन्या",
    "तुला",
    "वृश्चिक",
    "धनु",
    "मकर",
    "कुंभ",
    "मीन",
  ];

  return (
    <>
      <div className="bg-black text-white p-3 text-center text-sm font-semibold tracking-wide">
        गौतम Astro • Premium Astrology App
      </div>

      <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100 p-5">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="bg-white rounded-[30px] shadow-2xl border border-orange-200 p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h1 className="text-5xl font-extrabold text-orange-700">
                  गौतम ज्योतिष केंद्र
                </h1>
                <p className="mt-3 text-lg text-gray-600">
                  Professional Astrology Software Dashboard
                </p>
              </div>

              <div className="bg-gradient-to-r from-orange-600 to-red-500 text-white rounded-3xl px-8 py-5 shadow-xl">
                <p className="text-2xl font-bold">Premium Edition</p>
                <p className="text-sm mt-1">2026 Astrology Panel</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-[30px] shadow-2xl p-8 border border-orange-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-orange-700">
                  Kundli Generator
                </h2>
                <button className="bg-orange-600 text-white px-5 py-2 rounded-2xl shadow-lg hover:bg-orange-700 transition-all">
                  PDF Download
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="पूरा नाम"
                  className="p-4 rounded-2xl border border-orange-200"
                />

                <input
                  type="date"
                  className="p-4 rounded-2xl border border-orange-200"
                />

                <input
                  type="time"
                  className="p-4 rounded-2xl border border-orange-200"
                />

                <input
                  type="text"
                  placeholder="जन्म स्थान"
                  className="p-4 rounded-2xl border border-orange-200"
                />
              </div>

              <div className="flex flex-wrap gap-4 mt-6">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-7 py-3 rounded-2xl shadow-lg font-semibold">
                  Kundli Generate
                </button>

                <button className="bg-red-500 hover:bg-red-600 text-white px-7 py-3 rounded-2xl shadow-lg font-semibold">
                  Match Making
                </button>
              </div>

              <div className="mt-8 bg-orange-50 rounded-3xl p-6 border border-orange-200">
                <h3 className="text-2xl font-bold text-orange-700 mb-4">
                  AI Prediction
                </h3>

                <p className="text-gray-700 leading-8">
                  आपकी कुंडली के अनुसार आने वाला समय सफलता और नए अवसरों
                  से भरा रहेगा। आर्थिक लाभ और पारिवारिक सुख प्राप्त होगा।
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[30px] shadow-2xl p-8 border border-orange-100">
              <h2 className="text-3xl font-bold text-orange-700 mb-6">
                Astrology Services
              </h2>

              <div className="space-y-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-orange-50 hover:bg-orange-100 transition-all border border-orange-200 rounded-2xl px-5 py-4"
                  >
                    <p className="text-lg font-medium text-gray-700">
                      {service}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-r from-orange-600 to-red-500 text-white rounded-3xl p-6 shadow-xl">
                <h3 className="text-2xl font-bold">Contact Details</h3>
                <p className="mt-3">📞 +91 98765 43210</p>
                <p className="mt-2">📍 Gautam Jyotish Kendra</p>
                <p className="mt-2">🕉️ Astrology Expert</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[30px] shadow-2xl p-8 border border-orange-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-orange-700">
                12 राशियाँ
              </h2>

              <div className="text-sm bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold">
                Daily Horoscope
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
              {rashis.map((rashi, index) => (
                <div
                  key={index}
                  className="bg-orange-50 border border-orange-200 rounded-3xl p-5 text-center hover:scale-105 transition-all duration-300 shadow-md"
                >
                  <div className="text-4xl mb-3">♈</div>
                  <p className="text-xl font-bold text-orange-700">{rashi}</p>
                  <p className="text-sm text-gray-600 mt-2">शुभ दिन</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              ["Clients", "1,245"],
              ["Generated Kundli", "8,520"],
              ["Match Reports", "2,105"],
              ["Predictions", "99%"],
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[30px] shadow-xl p-6 border border-orange-100 text-center"
              >
                <h3 className="text-4xl font-extrabold text-orange-700">
                  {item[1]}
                </h3>
                <p className="mt-3 text-gray-600 text-lg">{item[0]}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[30px] shadow-2xl border border-orange-100 p-8">
            <h2 className="text-3xl font-bold text-orange-700 mb-6 text-center">
              ग्रह स्थिति
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                "सूर्य",
                "चंद्र",
                "मंगल",
                "बुध",
                "गुरु",
                "शुक्र",
                "शनि",
                "राहु",
              ].map((planet, index) => (
                <div
                  key={index}
                  className="bg-orange-50 rounded-3xl p-6 border border-orange-200 text-center hover:bg-orange-100 transition-all"
                >
                  <div className="text-4xl mb-3">🪐</div>
                  <p className="text-2xl font-bold text-orange-700">{planet}</p>
                  <p className="mt-2 text-gray-600">शुभ स्थिति</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MenuButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-3 rounded-2xl font-semibold transition-all ${
        active
          ? "bg-orange-600 text-white shadow-lg"
          : "bg-orange-100 text-orange-700"
      }`}
    >
      {label}
    </button>
  );
}
