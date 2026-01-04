"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Cara Kerja", href: "#cara-kerja" },
        { name: "Untuk Owner", href: "#owner" },
        { name: "Untuk Talent", href: "#talent" },
        { name: "FAQ", href: "#faq" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-warm/80 backdrop-blur-md shadow-sm border-b border-navy/5"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold text-navy tracking-tight">
                            ImpactShift
                        </Link>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-navy/80 hover:text-navy font-medium transition-colors text-sm"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="text-navy font-semibold text-sm hover:text-navy/80 px-4 py-2 transition-colors"
                        >
                            Masuk
                        </Link>
                        <Link
                            href="#"
                            onClick={(e) => e.preventDefault()}
                            className="bg-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-navy-light transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Daftar Sekarang
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-navy p-2"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-warm border-t border-navy/5 px-4 pt-2 pb-6 shadow-lg">
                    <div className="space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-3 rounded-md text-base font-medium text-navy hover:bg-navy/5"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col space-y-3">
                            <Link
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block text-center px-4 py-2 text-navy font-semibold bg-white border border-navy/10 rounded-xl"
                            >
                                Masuk
                            </Link>
                            <Link
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="block text-center px-4 py-2 text-white font-semibold bg-navy rounded-xl"
                            >
                                Daftar Sekarang
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
