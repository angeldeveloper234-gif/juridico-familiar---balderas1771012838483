import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-[#030303]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2000&auto=format&fit=crop" 
                    alt="Legal Background" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/90 to-transparent" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        <h1 className="font-serif leading-tight">
                            <span className="block text-white/40 italic text-4xl md:text-5xl mb-4 font-light">Defendiendo</span> 
                            <span className="block text-white text-6xl md:text-8xl font-bold tracking-tighter">TU</span> 
                            <span className="block text-[#C6A87C] ml-20 text-6xl md:text-8xl font-bold tracking-tighter">FAMILIA</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        <TextReveal className="text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed font-light">
                            Jurídico Familiar - Balderas. Resolvemos lo que parece imposible con empatía y estrategia legal.
                        </TextReveal>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-6"
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-white rounded-none px-10 h-14 text-lg tracking-wide"
                            onClick={() => window.location.href = "#contact"}
                        >
                            Consulta Inicial
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Floating Card */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 right-4 md:right-10 bg-[#111] border-l-4 border-[#C6A87C] p-6 max-w-xs hidden md:block"
            >
                <p className="text-[#C6A87C] font-serif text-xl italic mb-1">"Justicia y Paz"</p>
                <p className="text-zinc-500 text-sm uppercase tracking-widest">Est. 5.0 Estrellas | +142 Casos Éxito</p>
            </motion.div>
        </section>
    );
}