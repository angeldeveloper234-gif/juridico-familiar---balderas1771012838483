import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#080808] border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">Hablemos de tu Caso</h2>
                        <p className="text-zinc-400 mb-12 text-lg font-light">
                            La primera decisión es la más importante. Agenda una consulta para evaluar tu situación legal con honestidad y estrategia.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-white font-serif text-xl mb-2">Teléfono</h4>
                                    <a href="tel:+524772027014" className="text-zinc-400 hover:text-white transition-colors block">+52 477 202 7014</a>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-white font-serif text-xl mb-2">Ubicación</h4>
                                    <p className="text-zinc-400">Blvr. Mariano Escobedo Pte. 1804,<br/>León Moderno, León, Gto.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-white font-serif text-xl mb-2">Email</h4>
                                    <a href="mailto:contacto@balderas.com" className="text-zinc-400 hover:text-white transition-colors">contacto@balderas.com</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[400px] md:h-auto w-full bg-zinc-900 relative overflow-hidden">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.977263876748!2d-101.6823986850658!3d21.11347598595256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bbf5888349b09%3A0x8660b6310464867!2sBlvd.%20Mariano%20Escobedo%20Pte.%201804%2C%20Le%C3%B3n%20Moderno%2C%2037480%20Le%C3%B3n%2C%20Gto.!5e0!3m2!1ses!2smx!4v1625680000000!5m2!1ses!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy"
                            className="grayscale invert contrast-125 brightness-75"
                        ></iframe>
                        <div className="absolute inset-0 pointer-events-none border border-white/10" />
                    </div>
                </div>
            </div>
        </section>
    );
}