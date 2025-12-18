import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Innovation Technologique
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-gray-900 tracking-tight mb-8 leading-[1.1]">
                        L'IA qui révolutionne <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">
                            la gestion de l'électricité
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                        <span className="font-semibold text-gray-900">Guinea Smart Electricity</span> est une solution innovante permettant d'optimiser la distribution et la consommation énergétique grâce à l'intelligence artificielle.
                    </p>
                </div>
            </div>
        </section>
    );
}
