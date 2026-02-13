import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "¿Cuánto cuesta la consulta inicial?",
        a: "Nuestra consulta inicial tiene un costo preferencial para evaluar su caso a fondo. Si decide proceder con nosotros, este monto se abona a sus honorarios totales.",
    },
    {
        q: "¿Cuánto tiempo tarda un divorcio?",
        a: "Depende del tipo de divorcio (voluntario o incausado). Un proceso de mutuo acuerdo puede resolverse en 1-3 meses, mientras que uno contencioso puede variar significativamente.",
    },
    {
        q: "¿Qué documentos necesito para empezar?",
        a: "Generalmente requerimos acta de matrimonio, actas de nacimiento de los hijos y comprobantes de domicilio e ingresos. Le daremos una lista detallada en su primera cita.",
    },
    {
        q: "¿Atienden casos urgentes de custodia?",
        a: "Sí. Entendemos que la seguridad de los menores es prioridad. Contáctenos inmediatamente si existe riesgo para sus hijos.",
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-32 bg-[#030303] px-4">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 text-white">Preguntas Frecuentes</h2>

                <div className="space-y-0 border-t border-white/10">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-white/10">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full py-8 text-left hover:bg-white/5 transition-colors px-4"
                            >
                                <span className="text-lg md:text-xl font-serif text-zinc-300">{faq.q}</span>
                                {openIndex === i ? <Minus className="w-5 h-5 text-[#C6A87C]" /> : <Plus className="w-5 h-5 text-zinc-500" />}
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-8 px-4 text-zinc-400 leading-relaxed font-light">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}