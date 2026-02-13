import { motion } from "framer-motion";

const features = [
    { number: "01", title: "Divorcios", desc: "Procesos ágiles y favorables." },
    { number: "02", title: "Pensión Alimenticia", desc: "Garantizando el futuro." },
    { number: "03", title: "Custodia", desc: "Protegiendo lo que más importa." },
    { number: "04", title: "Patria Potestad", desc: "Defensa de derechos parentales." }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303]">
            <div className="container mx-auto px-4 md:px-6">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-serif text-white mb-20"
                >
                    Áreas de Práctica
                </motion.h2>

                <div className="border-t border-white/10">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 px-4 md:px-8 transition-colors hover:bg-white/5 cursor-default"
                        >
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-[#C6A87C] font-mono text-sm md:text-base opacity-60 group-hover:opacity-100 transition-opacity">
                                        {item.number}
                                    </span>
                                    <h3 className="text-2xl md:text-4xl font-serif text-zinc-300 group-hover:text-white transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-zinc-500 group-hover:text-[#C6A87C] transition-colors md:max-w-xs text-sm md:text-base">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}