export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "9553a35f-1278-4020-87e6-812a8600d777",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "#contact", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        ui: {
            title: "Asistente Legal Balderas",
            subtitle: "En línea - Asesoría Inicial",
            footerText: "Balderas Jurídico Familiar",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0936a]",
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        messages: {
            welcome: "Bienvenido a Balderas. Soy su asistente legal virtual. ¿En qué asunto familiar podemos ayudarle hoy?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Por favor intente más tarde.",
            fallback: "Entendido. ¿Podría darme más detalles?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+524772027014"
    },

    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};