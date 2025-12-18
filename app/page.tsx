import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ActionSection from "@/components/ActionSection";
import InnovationSection from "@/components/InnovationSection";
import FloatingChatbot from "@/components/FloatingChatbot";
import Marche from "@/components/Marche";
import Transformer from "@/components/Transformer";
import Pourquoi from "@/components/Pourquoi";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ActionSection />
      <InnovationSection />
      <Marche />
      <Transformer />
      <Pourquoi />
      <Footer />
      <FloatingChatbot />
    </main>
  );
}
