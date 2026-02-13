import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- CONFIGURATION ---
const PHONE_NUMBER = "+524772027014";
const WHATSAPP_NUMBER = "524772027014";

export function StickyCallBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#030303] border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
            <Button
                className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white border-none rounded-none font-bold"
                onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#C6A87C] hover:bg-[#b0936a] text-black border-none rounded-none font-bold"
                onClick={() => window.location.href = `tel:${PHONE_NUMBER}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}