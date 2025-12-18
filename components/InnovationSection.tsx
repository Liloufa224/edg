import {
    Zap,
    Briefcase,
    TrendingDown,
    MessageSquare,
    BarChart3,
    ShieldCheck
} from "lucide-react";

export default function InnovationSection() {
    const cards = [
        {
            title: "EVA : Votre Conseiller IA Personnel",
            tag: "95% de satisfaction",
            icon: <Briefcase className="w-8 h-8 text-white" />,
            iconBg: "bg-orange-700",
            bgColor: "bg-[#e8fce8]", // Light green
            tagColor: "bg-[#bef7be] text-green-900",
        },
        {
            title: "Détection Intelligente d'Anomalies",
            tag: "Résolution 3x plus rapide",
            icon: <Zap className="w-8 h-8 text-white" />,
            iconBg: "bg-green-600",
            bgColor: "bg-[#e8fce8]",
            tagColor: "bg-[#bef7be] text-green-900",
        },
        {
            title: "Réduction de Vos Factures",
            tag: "Économies moyennes : 30%",
            icon: <TrendingDown className="w-8 h-8 text-white" />,
            iconBg: "bg-pink-500",
            bgColor: "bg-[#e8fce8]",
            tagColor: "bg-[#bef7be] text-green-900",
        },
        {
            title: "EVA : Votre Conseiller IA Personnel",
            tag: "95% de satisfaction",
            icon: <Briefcase className="w-8 h-8 text-white" />,
            iconBg: "bg-orange-700",
            bgColor: "bg-[#e8fce8]",
            tagColor: "bg-[#bef7be] text-green-900",
        },
        {
            title: "Support Multicanal Unifié",
            tag: "Disponible 24h/24",
            icon: <MessageSquare className="w-8 h-8 text-white" />,
            iconBg: "bg-amber-400",
            bgColor: "bg-[#fffce1]", // Light yellow
            tagColor: "bg-[#ffeebb] text-orange-900",
        },
        {
            title: "Prédictions de Consommation",
            tag: "Précision de 92%",
            icon: <BarChart3 className="w-8 h-8 text-white" />,
            iconBg: "bg-indigo-500",
            bgColor: "bg-[#fffce1]",
            tagColor: "bg-[#ffeebb] text-orange-900",
        },
        {
            title: "Paiements Sécurisés Simplifiés",
            tag: "100% sécurisé",
            icon: <ShieldCheck className="w-8 h-8 text-white" />,
            iconBg: "bg-blue-500",
            bgColor: "bg-[#fffce1]",
            tagColor: "bg-[#ffeebb] text-orange-900",
        },
        {
            title: "Support Multicanal Unifié",
            tag: "Disponible 24h/24",
            icon: <MessageSquare className="w-8 h-8 text-white" />,
            iconBg: "bg-amber-400",
            bgColor: "bg-[#fffce1]",
            tagColor: "bg-[#ffeebb] text-orange-900",
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                        L'innovation EDG au service de votre quotidien
                    </h2>
                    <p className="text-gray-500 font-medium text-lg">
                        Découvrez comment l'IA transforme votre expérience
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className={`${card.bgColor} p-8 rounded-[2rem] hover:scale-[1.02] transition-transform duration-300 flex flex-col items-start min-h-[280px]`}
                        >
                            {/* Icon Box */}
                            <div className={`${card.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6`}>
                                {card.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-slate-900 mb-auto leading-tight">
                                {card.title}
                            </h3>

                            {/* Tag */}
                            <div className={`mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full ${card.tagColor} text-sm font-bold`}>
                                <Zap size={16} className="fill-current" />
                                {card.tag}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
