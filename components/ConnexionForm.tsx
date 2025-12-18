"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, ArrowRight, X, ArrowLeft, BarChart } from "lucide-react";

export default function ConnexionForm() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // TODO: Implement login logic
        console.log("Login data:", formData);
        setTimeout(() => setLoading(false), 2000); // Simulate loading
    };

    return (
        <div className="min-h-screen bg-emerald-50/30 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] shadow-xl w-full max-w-md p-8 relative">

                {/* Top Navigation */}
                <div className="flex justify-between items-center mb-6 text-slate-500">
                    <Link href="/" className="flex items-center gap-2 hover:text-slate-800 transition-colors font-medium text-sm">
                        <ArrowLeft size={18} /> Retour
                    </Link>
                    <Link href="/" className="hover:bg-slate-100 p-2 rounded-full transition-colors">
                        <X size={20} />
                    </Link>
                </div>

                {/* Logo & Header */}
                <div className="flex flex-col items-center mb-8">
                    <div className="mb-4">
                        {/* Placeholder for Logo - Using Icon as per style */}
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-emerald-500/20 shadow-sm">
                            <span className="font-bold text-2xl text-emerald-600">G</span>
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Connexion PME</h1>
                    <p className="text-slate-500 text-sm">Accédez à votre espace entreprise</p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Field */}
                    <div>
                        <label className="block text-slate-900 font-bold mb-2 flex items-center gap-2 text-sm">
                            <Mail size={16} className="text-purple-300" /> Email professionnel
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="contact@entreprise.gn"
                            required
                            className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50/50 outline-none transition-all text-slate-600 placeholder:text-slate-300"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-slate-900 font-bold mb-2 flex items-center gap-2 text-sm">
                            <Lock size={16} className="text-yellow-400" /> Mot de passe
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="........"
                                required
                                className="w-full px-4 py-3.5 rounded-2xl border border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50/50 outline-none transition-all text-slate-600 placeholder:text-slate-300 pr-12"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#00ac00] hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200/50 transition-all flex items-center justify-center gap-2 mt-8 group"
                    >
                        {loading ? (
                            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        ) : (
                            <>
                                <span className="translate-x-1 group-hover:translate-x-0 transition-transform">Se connecter</span>
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                    <Link href="/inscription" className="text-[#00ac00] font-bold text-sm hover:text-emerald-700 transition-colors">
                        Inscrire mon entreprise
                    </Link>
                </div>
            </div>
        </div>
    );
}
