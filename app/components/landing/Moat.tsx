import SectionWrapper from "../SectionWrapper";
import { BadgeCheck, Star, Quote } from "lucide-react";

export default function Moat() {
    return (
        <div className="bg-navy overflow-hidden">
            <SectionWrapper>
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="lg:w-1/2 text-center lg:text-left space-y-6">
                        <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                            Lebih dari Sertifikat. <br />
                            <span className="text-green-soft">Ini Mata Uang Reputasi.</span>
                        </h2>
                        <p className="text-lg text-white/70">
                            Sertifikat partisipasi sudah kuno. ImpactShift memberikan Transkrip Kontribusi Terverifikasi yang berisi data riil: skor skill, ruang lingkup kerja, dan feedback reviewer.
                        </p>
                        <div className="pt-4">
                            <button
                                type="button"
                                className="bg-white text-navy px-8 py-3 rounded-xl font-bold hover:bg-warm transition-colors shadow-lg shadow-white/10"
                            >
                                Lihat Contoh Transkrip
                            </button>
                        </div>
                    </div>

                    {/* Visual: The Transcript Card */}
                    <div className="lg:w-1/2 w-full relative perspective-1000">
                        {/* The Card */}
                        <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-2xl transform rotate-y-6 hover:rotate-y-0 transition-transform duration-500 border border-white/10">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <BadgeCheck className="text-blue-600 w-5 h-5" />
                                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Verified Contribution</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-navy">Rebranding Visual UMKM Kopi Senja</h3>
                                    <p className="text-sm text-gray-500">Project ID: #ISM-2024-8821 • Completed Oct 2024</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold text-navy">
                                    KS
                                </div>
                            </div>

                            {/* Body Details */}
                            <div className="space-y-6">
                                {/* Scores */}
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="bg-warm/50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-navy">9.2</div>
                                        <div className="text-[10px] uppercase font-bold text-gray-500">Comm</div>
                                    </div>
                                    <div className="bg-warm/50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-navy">8.8</div>
                                        <div className="text-[10px] uppercase font-bold text-gray-500">Tech</div>
                                    </div>
                                    <div className="bg-warm/50 p-3 rounded-lg text-center">
                                        <div className="text-2xl font-bold text-navy">9.5</div>
                                        <div className="text-[10px] uppercase font-bold text-gray-500">Timeliness</div>
                                    </div>
                                </div>

                                {/* Reviewer Note */}
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Quote className="w-4 h-4 text-gray-400 fill-gray-400" />
                                        <span className="text-xs font-bold text-gray-500">Reviewer Note</span>
                                    </div>
                                    <p className="text-sm text-gray-600 italic">
                                        "Eksekusi visual sangat kuat, terutama di bagian packaging. Mampu menerjemahkan brief abstrak menjadi desain konkret yang fresh."
                                    </p>
                                    <div className="mt-3 flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-navy/10 flex items-center justify-center text-[10px]">R</div>
                                        <span className="text-xs text-gray-500">Validated by Professional Reviewer</span>
                                    </div>
                                </div>

                                {/* Skills Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {['Adobe Illustrator', 'Brand Identity', 'Packaging', 'Copywriting'].map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-navy/5 text-navy text-xs rounded-full font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative Elements around card */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-soft rounded-full blur-2xl opacity-20 hover:opacity-40 transition-opacity"></div>
                            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-orange-burnt rounded-full blur-2xl opacity-20 hover:opacity-40 transition-opacity"></div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
}
