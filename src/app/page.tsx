import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LightboxProvider } from "@/components/Lightbox";
import { About, Contact, Footer, Index, Lens, Practice, Process, SelectedWorks, UpClose, Words } from "@/components/Sections";

export default function Home() {
  return (
    <LightboxProvider>
      <Header />
      <main id="main">
        <Hero />
        <Practice />
        <SelectedWorks />
        <UpClose />
        <Index />
        <Process />
        <Words />
        <About />
        <Lens />
        <Contact />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
