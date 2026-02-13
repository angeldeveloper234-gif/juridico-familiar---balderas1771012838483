import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// --- CONFIGURATION ---
const WHATSAPP_NUMBER = "524772027014";
const DEFAULT_MESSAGE = "Hola, me gustaría agendar una consulta legal.";

export function WhatsAppFloat() {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed z-40 bottom-8 right-8 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#20bd5a] transition-colors hidden md:flex items-center justify-center"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle className="w-8 h-8 fill-current" />
        </motion.a>
    );
}