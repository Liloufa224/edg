import Link from "next/link";
import { Facebook, Twitter, Instagram, MapPin, Mail, Phone, Zap } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-12 mb-16">
                    {/* Column 1: Info & Social */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-slate-100 flex items-center justify-center p-2">
                                <Zap className="text-green-600 fill-green-600" />
                            </div>
                        </div>
                        <p className="text-slate-500 leading-relaxed max-w-xs">
                            L'innovation IA au service de la relation client EDG en Guinée
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                                <Twitter size={20} />
                            </Link>
                            <Link href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                                <Instagram size={20} />
                            </Link>
                        </div>
                    </div>

                    {/* Column 2: Liens rapides */}
                    <div>
                        <h3 className="font-bold text-slate-900 text-lg mb-6">Liens rapides</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="#" className="text-slate-500 hover:text-green-600 transition-colors">
                                    Espace Citoyen
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-slate-500 hover:text-green-600 transition-colors">
                                    Espace Manager
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-slate-500 hover:text-green-600 transition-colors">
                                    Espace Technicien
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-slate-500 hover:text-green-600 transition-colors">
                                    Support Client EDG
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-slate-500 hover:text-green-600 transition-colors">
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h3 className="font-bold text-slate-900 text-lg mb-6">Contact</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <MapPin className="text-slate-400 w-5 h-5 mt-1" />
                                <span className="text-slate-500">Conakry, Guinée</span>
                            </li>
                            <li className="flex items-start gap-4">
                                <Mail className="text-slate-400 w-5 h-5 mt-1" />
                                <span className="text-slate-500">contact@guineasm.gn</span>
                            </li>
                            <li className="flex items-start gap-4">
                                <Phone className="text-slate-400 w-5 h-5 mt-1" />
                                <span className="text-slate-500">+224 XX XXX XXXX</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-200 pt-8 text-center">
                    <p className="text-slate-500 mb-4">
                        &copy; {new Date().getFullYear()} EDG Solutions - Électricité Intelligente de Guinée
                    </p>
                    <div className="flex justify-center gap-8 flex-wrap">
                        <Link href="#" className="text-slate-400 hover:text-slate-600 text-sm">
                            Politique de confidentialité
                        </Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600 text-sm">
                            Conditions d'utilisation
                        </Link>
                        <Link href="#" className="text-slate-400 hover:text-slate-600 text-sm">
                            Mentions légales
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
