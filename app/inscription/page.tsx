import InscriptionForm from "@/components/InscriptionForm";
import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";

export default function InscriptionPage() {
    return (
        <main className="min-h-screen bg-[#f8faf9] py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center relative">

            {/* Top Navigation / Close buttons */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center text-gray-500">
                <Link href="/" className="flex items-center gap-2 hover:text-slate-900 transition-colors font-medium">
                    <ArrowLeft size={20} /> Retour
                </Link>
                <Link href="/" className="hover:text-slate-900 transition-colors">
                    <X size={24} />
                </Link>
            </div>

            <InscriptionForm />

        </main>
    );
}
