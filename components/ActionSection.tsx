import Link from "next/link";
import { User, Zap } from "lucide-react";

export default function ActionSection() {
    return (
        <section className="py-12 bg-white/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Espace Client Card */}
                    <Link
                        href="#"
                        className="group relative overflow-hidden bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <User size={120} className="text-primary" />
                        </div>
                        <div className="relative z-10 flex flex-col items-start h-full">
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                                <User size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Espace Client EDG</h3>
                            <p className="text-gray-500 mb-6">Accédez à votre compte, payez vos factures et suivez votre consommation.</p>
                            <span className="mt-auto text-primary font-semibold flex items-center gap-2">
                                Accéder
                                <span className="block w-6 h-0.5 bg-primary group-hover:w-8 transition-all"></span>
                            </span>
                        </div>
                    </Link>

                    {/* Espace EDG Card */}
                    <Link
                        href="#"
                        className="group relative overflow-hidden bg-gray-900 p-8 rounded-2xl shadow-xl shadow-gray-900/20 hover:shadow-gray-900/30 transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Zap size={120} className="text-white" />
                        </div>
                        <div className="relative z-10 flex flex-col items-start h-full text-white">
                            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Espace EDG</h3>
                            <p className="text-gray-400 mb-6">Portail réservé aux employés et techniciens EDG pour la gestion du réseau.</p>
                            <span className="mt-auto text-white font-semibold flex items-center gap-2">
                                Se connecter
                                <span className="block w-6 h-0.5 bg-white group-hover:w-8 transition-all"></span>
                            </span>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
