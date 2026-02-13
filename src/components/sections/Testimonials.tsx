import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        author: "Ricardo M.",
        role: "Caso de Éxito",
        quote: "Hizo que una situación imposible pareciera un trámite. Acabó una demanda extremadamente difícil en solo 3 meses.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
        author: "Ahtziri Arzate",
        role: "Cliente Satisfecha",
        quote: "Siempre me asesoró desde el inicio hasta obtener mi documentación. Persona con experiencia y empatía.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#050505]">
            {testimonials.map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row min-h-[60vh]">
                    {/* Image Side - Alternating */}
                    <div className={`w-full md:w-1/2 relative ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                        <div className="absolute inset-0 bg-[#C6A87C]/10 mix-blend-overlay z-10" />
                        <img 
                            src={item.image} 
                            alt={item.author} 
                            className="w-full h-full object-cover grayscale contrast-125"
                        />
                    </div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center p-12 md:p-24 bg-[#080808] border-y border-white/5">
                        <Quote className="w-10 h-10 text-[#C6A87C] mb-8 opacity-50" />
                        <motion.blockquote 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-2xl md:text-3xl font-serif leading-relaxed text-zinc-200 mb-8"
                        >
                            "{item.quote}"
                        </motion.blockquote>
                        <div>
                            <cite className="not-italic font-bold text-white block tracking-wide">{item.author}</cite>
                            <span className="text-[#C6A87C] text-sm uppercase tracking-widest">{item.role}</span>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}