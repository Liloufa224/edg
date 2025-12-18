import { CreditCard, Bell, Sparkles, Rocket } from "lucide-react";

export default function Pourquoi() {
    const features = [
        {
            title: "Paiement Simplifié",
            description: "Sécurisé via Mobile Money",
            icon: <CreditCard className="w-8 h-8 text-white" />,
            color: "bg-green-500"
        },
        {
            title: "Alertes Intelligentes",
            description: "IA anticipe vos besoins",
            icon: <Bell className="w-8 h-8 text-white" />,
            color: "bg-amber-400"
        },
        {
            title: "EVA Assistant IA",
            description: "Support 24h/24",
            icon: <Sparkles className="w-8 h-8 text-white" />,
            color: "bg-green-500"
        },
        {
            title: "EDG Partout",
            description: "App, SMS, WhatsApp",
            icon: <Rocket className="w-8 h-8 text-white" />,
            color: "bg-green-500"
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Pourquoi choisir Guinea Smart Electricity ?
                    </h2>
                    <p className="text-gray-500 font-medium text-lg">
                        L'IA au service de votre expérience EDG
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center group">
                            <div className={`${feature.color} w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg shadow-gray-200 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                {feature.icon}
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 text-sm font-medium">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
