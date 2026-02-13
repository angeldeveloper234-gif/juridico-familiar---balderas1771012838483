import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

import { LegalBotWidget } from "@/components/features/LegalBotWidget";
import { CustomCursor } from "@/components/features/CustomCursor";
import { WhatsAppFloat } from "@/components/features/WhatsAppFloat";
import { StickyCallBar } from "@/components/features/StickyCallBar";
import { AccessibilityMenu } from "@/components/features/AccessibilityMenu";
import { config } from "@/config";

export function Home() {
    return (
        <main className="bg-[#030303] text-white relative selection:bg-[#C6A87C] selection:text-black">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <FAQ />
            <Contact />
            <Footer />

            {/* Active Features */}
            <WhatsAppFloat />
            <StickyCallBar />
            <AccessibilityMenu />
            <CustomCursor />
            
            <LegalBotWidget
                webhookUrl={config.chatbot.webhookUrl}
                clientId={config.landingClientId}
            />
        </main>
    );
}