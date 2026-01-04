import SectionWrapper from "../SectionWrapper";
import { Lock, Zap, FileSearch, Award } from "lucide-react";

export default function HowItWorks() {
    const steps = [
        {
            icon: <Lock className="w-6 h-6" />,
            title: "1. Lock Scope & Deposit",
            desc: "Owner memilih paket proyek yang terstandar dan mendepositkan dana ke Escrow."
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "2. Execute Project",
            desc: "Talent terpilih mengerjakan proyek mengikuti panduan Rubrik yang jelas."
        },
        {
            icon: <FileSearch className="w-6 h-6" />,
            title: "3. Professional Review",
            desc: "Reviewer melakukan validasi hasil kerja berdasarkan kriteria yang disepakati."
        },
        {
            icon: <Award className="w-6 h-6" />,
            title: "4. Verified & Paid",
            desc: "Dana dicairkan ke Talent, dan Talent menerima Transkrip Kontribusi Terverifikasi."
        }
    ];

    return (
        <div className="bg-white" id="cara-kerja">
            <SectionWrapper>
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Proses Simpel & Transparan</h2>
                    <p className="text-lg text-navy/60">Tidak ada negosiasi alot, tidak ada ghosting. Semua tertata rapi.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-warm/30 rounded-2xl p-6 border border-navy/5 hover:border-navy/20 transition-all hover:-translate-y-1 hover:shadow-lg group">
                            <div className="w-12 h-12 rounded-xl bg-white border border-navy/10 flex items-center justify-center text-navy mb-6 group-hover:bg-navy group-hover:text-white transition-colors shadow-sm">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                            <p className="text-sm text-navy/70 leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
