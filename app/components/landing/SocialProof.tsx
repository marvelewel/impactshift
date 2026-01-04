import SectionWrapper from "../SectionWrapper";
import Image from "next/image";

export default function SocialProof() {
    const logos = [
        { name: "Company A", src: "/images/logo-umkm.svg" },
        { name: "Company B", src: "/images/logo-1.webp" },
        { name: "Company C", src: "/images/logo-2.svg" },
        { name: "Company D", src: "/images/logo-3.webp" },
        { name: "Company E", src: "/images/logo-5.webp" },
    ];

    return (
        <div className="border-b border-navy/5 bg-white">
            <SectionWrapper className="!py-10">
                <p className="text-center text-sm font-semibold text-navy/50 uppercase tracking-wider mb-8">
                    Dipercaya oleh 500+ UMKM dan Komunitas
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale transition-all hover:grayscale-0">
                    {logos.map((logo, index) => (
                        <div key={index} className="relative h-8 w-32 md:h-10 md:w-40">
                            <Image
                                src={logo.src}
                                alt={logo.name}
                                fill
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </SectionWrapper>
        </div>
    );
}
