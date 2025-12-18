import { MessageCircle } from "lucide-react";

export default function FloatingChatbot() {
    return (
        <button
            className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-110 transition-transform z-50 group font-bold"
            aria-label="Assistant Virtuel"
        >
            <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
            <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Besoin d'aide ?
            </span>
        </button>
    );
}
