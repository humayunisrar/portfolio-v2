import { Header } from "@/components/site/Header";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Work } from "@/components/site/Work";
import { Services } from "@/components/site/Services";
import { Process } from "@/components/site/Process";
import { Stack } from "@/components/site/Stack";
import { Contact } from "@/components/site/Contact";
import { contact, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            url: site.url,
            description: "Frontend and full-stack web developer.",
            email: contact.email,
            sameAs: [contact.linkedin, contact.github],
            knowsAbout: ["Web design", "Web development", "Next.js", "React", "Node.js", "AI", "LLMs", "RAG"],
          }),
        }}
      />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Process />
        <Stack />
        <Contact />
      </main>
    </>
  );
}
