"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-navy text-white pt-16 pb-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold tracking-tight mb-6 block">
                            ImpactShift
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            Platform infrastruktur kepercayaan yang menghubungkan UMKM dengan talenta muda untuk dampak nyata.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon icon={<Instagram size={20} />} href="#" />
                            <SocialIcon icon={<Twitter size={20} />} href="#" />
                            <SocialIcon icon={<Linkedin size={20} />} href="#" />
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-sm uppercase tracking-wider">Platform</h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Cara Kerja</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Harga</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Browse Projects</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Talent Leaderboard</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-sm uppercase tracking-wider">Company</h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Tentang Kami</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Karir</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Blog</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-bold mb-6 text-white text-sm uppercase tracking-wider">Legal</h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" onClick={(e) => e.preventDefault()} className="hover:text-green-soft transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm">
                        © {new Date().getFullYear()} ImpactShift Indonesia. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                        <span>Made with impact in Surabaya</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
    return (
        <Link
            href={href}
            onClick={(e) => e.preventDefault()}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-green-soft hover:text-white transition-all"
        >
            {icon}
        </Link>
    )
}
