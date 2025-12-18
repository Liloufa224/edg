import { Star } from "lucide-react";

export default function Transformer() {
    const testimonials = [
        {
            name: "Mariama Diallo",
            role: "Commerçante - Matam",
            quote: "Avant, j'attendais des heures au guichet EDG. Avec EVA, je paie mes factures en 2 minutes depuis ma boutique. Le service client a vraiment changé !",
        },
        {
            name: "Ibrahima Sow",
            role: "Gérant PME - Kaloum",
            quote: "EVA a détecté une anomalie sur notre compteur qui nous coûtait 150 000 GNF par mois. L'IA EDG m'a fait économiser une fortune !",
        },
        {
            name: "Aïssatou Bah",
            role: "Enseignante - Ratoma",
            quote: "Je reçois mes alertes par SMS avant même d'ouvrir l'application. Plus de surprise sur les factures. EDG est devenu vraiment transparent !",
        },
        {
            name: "Mamadou Kouyaté",
            role: "Restaurateur - Dixinn",
            quote: "L'IA prédit ma consommation avec une précision incroyable. Je planifie maintenant mon budget restaurant sans stress. Merci Guinea Smart !",
        },
        {
            name: "Fatoumata Camara",
            role: "Infirmière - Kipé",
            quote: "Payer avec Orange Money en quelques clics, parler à EVA la nuit quand j'ai une question... EDG a enfin compris ses clients !",
        },
        {
            name: "Moussa Sacko",
            role: "Entrepreneur - Landréah",
            quote: "J'ai signalé une panne via l'app, le technicien EDG est arrivé en 2h avec tout l'historique. Un service client digne du 21ème siècle !",
        },
    ];

    return (
        <section className="py-20 bg-[#f0fdf4]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                        Ils ont transformé leur expérience EDG
                    </h2>
                    <p className="text-gray-500 font-medium text-lg">
                        Découvrez comment l'IA améliore le quotidien des clients EDG en Guinée
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow flex flex-col items-start"
                        >
                            <div className="mb-4">
                                <h3 className="font-bold text-slate-900 text-lg">{item.name}</h3>
                                <p className="text-gray-500 text-sm">{item.role}</p>
                            </div>

                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-gray-600 text-[15px] leading-relaxed italic">
                                "{item.quote}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
