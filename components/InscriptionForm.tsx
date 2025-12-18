"use client";

import { useState } from "react";
import { User, Mail, Phone, Lock, Eye, EyeOff, BarChart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InscriptionForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess(false);

        if (formData.password !== formData.confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/inscris", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nom: formData.nom,
                    prenom: formData.prenom,
                    email: formData.email,
                    telephone: formData.telephone,
                    password: formData.password,
                }),
            });

            let data;
            const contentType = res.headers.get("content-type");
            if (contentType && contentType.indexOf("application/json") !== -1) {
                data = await res.json();
            } else {
                // Should be a text/html error from the server (500, 404, etc)
                const text = await res.text();
                // If it's not OK, throw with a generic message or the status text
                // We avoid parsing invalid JSON here
                throw new Error(`Erreur serveur (${res.status}): ${res.statusText}`);
            }

            if (!res.ok) {
                throw new Error(data.message || "Une erreur est survenue");
            }

            setSuccess(true);
            // Optional: Redirect after success
            setTimeout(() => router.push("/connexion"), 2000);

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-lg mx-auto border border-gray-100">
            {/* Header with Icon */}
            <div className="flex flex-col items-center mb-8">
                <div className="relative mb-4">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center border-2 border-green-100">
                        <BarChart className="text-emerald-500 w-10 h-10" />
                    </div>
                    <div className="absolute bottom-0 right-0 bg-slate-100 rounded-full p-1 border-2 border-white">
                        <User size={16} className="text-gray-500" />
                    </div>
                </div>

                <h2 className="text-green-600 font-bold text-sm uppercase tracking-wide mb-2">Guinea Smart Electricity</h2>
                <h1 className="text-3xl font-black text-slate-900 mb-2">Inscription Manager</h1>
                <p className="text-gray-500 text-sm">Créez votre compte de gestion EDG</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Nom */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <User size={16} className="text-purple-600" /> Nom
                    </label>
                    <input
                        type="text"
                        name="nom"
                        placeholder="Sidibé"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700"
                        value={formData.nom}
                        onChange={handleChange}
                    />
                </div>

                {/* Prénom */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <User size={16} className="text-purple-600" /> Prénom
                    </label>
                    <input
                        type="text"
                        name="prenom"
                        placeholder="Mamadou Aliou"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700"
                        value={formData.prenom}
                        onChange={handleChange}
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <Mail size={16} className="text-slate-400" /> Email professionnel
                    </label>
                    <input
                        type="email"
                        name="email"
                        placeholder="prenom.nom@edg.gn"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                {/* Téléphone */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <Phone size={16} className="text-red-500" /> Téléphone
                    </label>
                    <input
                        type="tel"
                        name="telephone"
                        placeholder="+224 XXX XX XX XX"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700"
                        value={formData.telephone}
                        onChange={handleChange}
                    />
                </div>

                {/* Mot de passe */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <Lock size={16} className="text-yellow-500" /> Mot de passe
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="........"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700 pr-10"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-slate-700 font-bold mb-2 flex items-center gap-2 text-sm">
                        <Lock size={16} className="text-blue-500" /> Confirmer le mot de passe
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="........"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-700 pr-10"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {/* Messages */}
                {error && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="p-3 rounded-lg bg-green-50 text-green-600 text-sm font-medium">
                        Inscription réussie ! Redirection...
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#00ac00] hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all flex items-center justify-center gap-2 mt-4"
                >
                    {loading ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                        <>
                            <User size={20} /> S'inscrire
                        </>
                    )}
                </button>
            </form>

            {/* Footer Links */}
            <div className="mt-8 text-center space-y-2">
                <p className="text-gray-500 text-sm">
                    Déjà un compte ? <Link href="/connexion" className="text-green-600 font-bold hover:underline">Se connecter</Link>
                </p>
                <Link href="/" className="block text-gray-400 text-xs font-medium hover:text-gray-600">
                    Retour à l'accueil
                </Link>
            </div>
        </div>
    );
}
