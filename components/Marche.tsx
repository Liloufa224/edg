import { User, Building2, Wrench, BarChart2, Landmark } from "lucide-react";

export default function Marche() {
    const users = [
        {
            title: "Pour les Citoyens",
            icon: <User className="w-6 h-6 text-purple-600" />,
            iconBg: "bg-purple-100",
            features: [
                "Consultez et payez vos factures en 2 clics",
                "Signalez des pannes instantanément",
                "Discutez avec EVA, votre assistant IA 24h/24"
            ]
        },
        {
            title: "Pour les PME",
            icon: <Building2 className="w-6 h-6 text-blue-600" />,
            iconBg: "bg-blue-100",
            features: [
                "Gérez plusieurs compteurs professionnels",
                "Analysez votre consommation avec l'IA",
                "Recevez des recommandations d'économie"
            ]
        },
        {
            title: "Pour les Techniciens",
            icon: <Wrench className="w-6 h-6 text-green-600" />,
            iconBg: "bg-green-100",
            features: [
                "Recevez des tickets géolocalisés",
                "Optimisez vos trajets avec l'IA",
                "Historique complet de vos interventions"
            ]
        },
        {
            title: "Pour les Managers",
            icon: <BarChart2 className="w-6 h-6 text-teal-600" />,
            iconBg: "bg-teal-100",
            features: [
                "Tableau de bord en temps réel",
                "Suivez les performances des techniciens",
                "Analysez la satisfaction client avec l'IA"
            ]
        },
        {
            title: "Pour l'État",
            icon: <Landmark className="w-6 h-6 text-slate-600" />,
            iconBg: "bg-slate-200",
            features: [
                "Vue nationale des performances EDG",
                "Statistiques régionales en temps réel",
                "Rapports prédictifs alimentés par l'IA"
            ]
        }
    ];

    return (
        <section className="py-20 bg-[#f0fdf4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                        Comment ça marche ?
                    </h2>
                    <p className="text-gray-500 font-medium text-lg">
                        Une plateforme adaptée à chaque utilisateur
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {users.map((user, index) => (
                        <div
                            key={index}
                            className={`bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow ${
                                // Make the last two items span 1.5 cols if on large screen to center them nicely? 
                                // Or just keep simple grid. Design shows 3 top, 2 bottom.
                                // Let's force the last two to be centered in a 3-col grid is tricky with flex/grid mix.
                                // Simpler: Just standard grid, or use col-span logic.
                                // Logic: 5 items. 
                                // Index 3 and 4 (4th and 5th items) on lg screens could be centered?
                                // Let's proceed with a responsive grid where they just flow naturally.
                                // If user wants exact 3-2 layout, we can use flex flex-wrap justify-center.
                                ""
                                }`}
                        >
                            <div className={`${user.iconBg} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                                {user.icon}
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-6">
                                {user.title}
                            </h3>

                            <ul className="space-y-3">
                                {user.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                                        <span className="text-gray-600 text-sm font-medium leading-relaxed">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
