"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-warm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Text */}
                    <div className="flex flex-col items-start text-left space-y-8">
                        <div className="inline-flex items-center space-x-2 bg-navy/5 rounded-full px-4 py-1.5 border border-navy/10">
                            <span className="text-sm font-semibold text-navy">🚀 Platform Micro-Internship #1 di Indonesia</span>
                        </div>

                        <div className="space-y-4">
                            <h1 className="text-5xl lg:text-6xl font-extrabold text-navy leading-[1.1] tracking-tight">
                                Ubah Proyek Menjadi <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy to-navy-light">Aset Karir.</span>
                            </h1>
                            <p className="text-lg lg:text-xl text-navy/70 leading-relaxed max-w-lg">
                                Platform infrastruktur kepercayaan yang menghubungkan UMKM/Komunitas dengan Youth Talent untuk eksekusi proyek berbasis outcome yang terukur.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Link
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="group flex items-center justify-center space-x-2 bg-navy text-white px-8 py-4 rounded-2xl text-base font-semibold transition-all hover:bg-navy-light hover:shadow-lg hover:-translate-y-1"
                            >
                                <span>Cari Talenta</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <Link
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="flex items-center justify-center space-x-2 bg-transparent border-2 border-navy text-navy px-8 py-4 rounded-2xl text-base font-semibold hover:bg-navy/5 transition-colors"
                            >
                                <span>Mulai Misi Berbayar</span>
                            </Link>
                        </div>

                        <div className="flex items-center gap-6 pt-4 text-xs font-medium text-navy/60">
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 size={16} className="text-green-soft" />
                                <span>Garansi Kualitas</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 size={16} className="text-green-soft" />
                                <span>Escrow Secure Payment</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual */}
                    <div className="relative">
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-navy/10 bg-white p-2">
                            <Image
                                src="/images/gambar-hero.jpg"
                                alt="ImpactShift Platform Preview"
                                width={800}
                                height={600}
                                className="rounded-xl w-full h-auto object-cover"
                                priority
                            />
                        </div>

                        {/* Floating Cards for Effect */}
                        <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-xl shadow-xl border border-navy/5 max-w-[240px] hidden md:block animate-bounce-slow">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-full bg-green-soft/20 flex items-center justify-center">
                                    <CheckCircle2 size={16} className="text-green-soft" />
                                </div>
                                <span className="text-sm font-bold text-navy whitespace-nowrap">Proyek Selesai</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-green-soft h-full w-[85%]"></div>
                            </div>
                        </div>

                        {/* Decorative Blobs */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-orange-burnt/10 to-green-soft/10 rounded-full blur-3xl -z-10"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
