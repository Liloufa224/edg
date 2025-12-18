import Link from "next/link";
import { Menu } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
                            EDG
                        </div>
                        <span className="font-bold text-xl tracking-tight text-gray-900">
                            <span className="text-primary">EDG</span>
                            <span className="text-gray-600 ml-1 text-sm font-normal">Solutions</span>
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            href="/liste"
                            className="text-gray-600 hover:text-primary transition-colors font-medium"
                        >
                            Liste des inscrits
                        </Link>

                        <div className="flex items-center gap-4">
                            <Link
                                href="/connexion"
                                className="px-6 py-2.5 text-primary border border-primary/20 rounded-full font-medium hover:bg-primary/5 transition-colors"
                            >
                                Connexion
                            </Link>
                            <Link
                                href="/inscription"
                                className="px-6 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                            >
                                S'inscrire
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex md:hidden">
                        <button className="text-gray-500 hover:text-primary">
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
