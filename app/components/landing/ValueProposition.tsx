import SectionWrapper from "../SectionWrapper";
import Image from "next/image";
import { Check, ShieldCheck, UserCheck, Banknote, FileBadge, Briefcase } from "lucide-react";

export default function ValueProposition() {
    return (
        <div className="bg-white overflow-hidden">
            {/* Section A: For Owners */}
            <div id="owner">
                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Visual Left (Desktop) */}
                        <div className="order-2 lg:order-1 relative">
                            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                                <Image
                                    src="/images/for-owner.jpg"
                                    alt="Dashboard Owner"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-navy/5 rounded-full blur-3xl"></div>
                        </div>

                        {/* Content Right */}
                        <div className="order-1 lg:order-2 space-y-6">
                            <div className="inline-block px-3 py-1 rounded-full bg-orange-burnt/10 text-orange-burnt text-sm font-semibold">
                                Untuk Project Owner
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-navy">
                                Eksekusi Proyek Cepat, <br />
                                <span className="text-orange-burnt">Kualitas Dijamin.</span>
                            </h2>
                            <p className="text-lg text-navy/70">
                                Kami memastikan setiap dana yang Anda keluarkan menghasilkan output yang nyata, bukan sekadar janji.
                            </p>

                            <div className="space-y-4 pt-4">
                                <FeatureItem
                                    icon={<Briefcase className="w-5 h-5 text-white" />}
                                    color="bg-navy"
                                    title="Outcome Job, Bukan Hourly"
                                    desc="Pekerjaan terstandar (Scope Lock), Anda membayar untuk hasil akhir, bukan jam kerja."
                                />
                                <FeatureItem
                                    icon={<ShieldCheck className="w-5 h-5 text-white" />}
                                    color="bg-green-soft"
                                    title="Escrow Secure Payment"
                                    desc="Dana 100% aman di rekening bersama. Hanya cair setelah hasil diverifikasi dan disetujui."
                                />
                                <FeatureItem
                                    icon={<UserCheck className="w-5 h-5 text-white" />}
                                    color="bg-orange-burnt"
                                    title="Professional Reviewer"
                                    desc="Hasil kerja dinilai oleh Reviewer independen profesional untuk menjamin objektivitas."
                                />
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>

            {/* Section B: For Talent */}
            <div className="bg-warm/50" id="talent">
                <SectionWrapper>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Content Left */}
                        <div className="space-y-6">
                            <div className="inline-block px-3 py-1 rounded-full bg-green-soft/10 text-green-soft text-sm font-semibold">
                                Untuk Youth Talent
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-navy">
                                Kumpulkan Uang, <br />
                                <span className="text-green-soft">Bangun Reputasi.</span>
                            </h2>
                            <p className="text-lg text-navy/70">
                                Jangan biarkan skillmu menganggur. Ubah kemampuan menjadi pendapatan dan bukti karir yang valid.
                            </p>

                            <div className="space-y-4 pt-4">
                                <FeatureItem
                                    icon={<Banknote className="w-5 h-5 text-white" />}
                                    color="bg-navy"
                                    title="Paid Experience"
                                    desc="Akses proyek nyata dari industri dengan bayaran standar yang transparan."
                                />
                                <FeatureItem
                                    icon={<FileBadge className="w-5 h-5 text-white" />}
                                    color="bg-green-soft"
                                    title="Verified Transcript"
                                    desc="Dapatkan transkrip kontribusi resmi berisi skor & data kerja untuk CV-mu."
                                />
                                <FeatureItem
                                    icon={<Check className="w-5 h-5 text-white" />}
                                    color="bg-orange-burnt"
                                    title="Real Portfolio"
                                    desc="Bukti kerja nyata yang terverifikasi dan tidak bisa dipalsukan."
                                />
                            </div>
                        </div>

                        {/* Visual Right */}
                        <div className="relative">
                            <div className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-xl bg-gray-100">
                                <Image
                                    src="/images/young-talent.jpg"
                                    alt="Talent Portfolio"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-green-soft/10 rounded-full blur-3xl"></div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
}

function FeatureItem({ icon, title, desc, color }: { icon: React.ReactNode, title: string, desc: string, color: string }) {
    return (
        <div className="flex gap-4">
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-md`}>
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-navy mb-1">{title}</h4>
                <p className="text-sm text-navy/70 leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}
