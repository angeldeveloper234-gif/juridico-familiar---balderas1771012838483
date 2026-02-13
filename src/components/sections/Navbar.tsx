import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { label: "Áreas de Práctica", href: "#features" },
        { label: "Testimonios", href: "#testimonials" },
        { label: "Preguntas", href: "#faq" },
        { label: "Contacto", href: "#contact" }
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="text-2xl font-serif font-bold tracking-tight text-white">
                    Balderas<span className="text-[#C6A87C]">.</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-10">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm uppercase tracking-widest font-medium text-zinc-400 hover:text-[#C6A87C] transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button 
                        variant="outline" 
                        className="border-[#C6A87C] text-[#C6A87C] hover:bg-[#C6A87C] hover:text-black rounded-none px-6"
                        onClick={() => window.location.href = "#contact"}
                    >
                        Consulta Inicial
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-[#030303] border-b border-white/10"
                >
                    <div className="flex flex-col p-6 gap-6">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-lg font-serif text-zinc-300 hover:text-[#C6A87C]"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <Button 
                            className="w-full bg-[#C6A87C] text-black rounded-none"
                            onClick={() => {
                                setIsOpen(false);
                                window.location.href = "#contact";
                            }}
                        >
                            Consulta Inicial
                        </Button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}