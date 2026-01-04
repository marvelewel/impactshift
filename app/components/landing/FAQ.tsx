"use client";

import { useState } from "react";
import SectionWrapper from "../SectionWrapper";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
    const faqs = [
        {
            question: "Bagaimana sistem pembayaran Escrow bekerja?",
            answer: "Project Owner mendepositkan dana penuh di awal ke rekening bersama ImpactShift. Dana ini dikunci (frozen) dan tidak akan dicairkan ke Talent sampai hasil kerja disetujui oleh Owner dan divalidasi oleh Reviewer. Jika proyek gagal, dana dikembalikan ke Owner (potongan admin fee berlaku)."
        },
        {
            question: "Apakah ada garansi kualitas hasil kerja?",
            answer: "Ya. Setiap proyek dilengkapi dengan Rubrik Penilaian yang disepakati di awal. Jika hasil kerja talent tidak mencapai skor minimum pada Rubrik, talent wajib merevisi. Jika masih gagal, dana deposit dikembalikan ke Owner."
        },
        {
            question: "Siapa yang me-review hasil kerja talent?",
            answer: "ImpactShift memiliki jaringan Professional Reviewer (praktisi industri) yang akan menilai hasil kerja secara objektif berdasarkan standar industri, bukan sekadar selera subjektif."
        },
        {
            question: "Berapa biaya layanan ImpactShift?",
            answer: "Platform fee dikenakan sebesar 10% dari nilai proyek kepada Owner, dan 5% dari nilai pencairan kepada Talent. Fee ini mencakup biaya Escrow, platform, dan jasa Profesional Reviewer."
        }
    ];

    return (
        <div className="bg-warm" id="faq">
            <SectionWrapper>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-navy mb-4">Pertanyaan Umum</h2>
                    <p className="text-navy/60">Hal-hal yang sering ditanyakan tentang keamanan dan pembayaran.</p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}

function AccordionItem({ question, answer }: { question: string; answer: string }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white rounded-xl border border-navy/5 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
                <span className="font-bold text-navy text-lg">{question}</span>
                {isOpen ? <ChevronUp className="text-navy/50" /> : <ChevronDown className="text-navy/50" />}
            </button>
            <div
                className={`px-6 text-navy/70 leading-relaxed overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-48 pb-6 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                {answer}
            </div>
        </div>
    );
}
