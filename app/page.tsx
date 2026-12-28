import { Header } from "@/components/site/Header";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Work } from "@/components/site/Work";
import { Experience } from "@/components/site/Experience";
import { Education } from "@/components/site/Education";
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
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: site.name,
              url: site.url,
              jobTitle: "Full-Stack Developer",
              address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
              description: "Full-stack developer building React, Next.js and Node.js applications with LLM and RAG integration.",
              email: contact.email,
              sameAs: [contact.linkedin, contact.github],
              alumniOf: { "@type": "CollegeOrUniversity", name: "Sir Syed University of Engineering and Technology" },
              knowsAbout: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "MySQL", "PHP", "LLM integration", "RAG"],
            },
          }),
        }}
      />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Work />
        <Stack />
        <Education />
        <Contact />
      </main>
    </>
  );
}
