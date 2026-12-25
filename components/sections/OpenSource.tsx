import { ArrowUpRight, GitBranch, GitFork } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { LocalizedText } from "@/components/ui/LocalizedText";
import { SectionHeading } from "@/components/ui/SectionHeading";

const selectedRepositories = [
  {
    name: "amrender-rs",
    url: "https://github.com/CL4Y0101/amrender-rs",
    description: {
      en: "A clean-room Alight Motion preset renderer in Rust. It supports 70 of 315 effect types. In a benchmark on a machine without a GPU, it was 5.2 times as fast as the web route.",
      id: "Renderer preset Alight Motion yang dibuat secara clean-room dengan Rust. Mendukung 70 dari 315 tipe efek. Dalam benchmark di mesin tanpa GPU, renderer ini 5,2 kali lebih cepat dari jalur web.",
    },
  },
  {
    name: "BacaAI",
    url: "https://github.com/CL4Y0101/bacaai",
    description: {
      en: "An open source Chrome extension.",
      id: "Ekstensi Chrome open source.",
    },
  },
  ...projects.flatMap((project) => {
    const repository = project.links.find((link) => link.kind === "repository");
    if (!repository) return [];

    const technologies = project.technologies.slice(0, 3).join(", ");
    return [{
      name: project.title,
      url: repository.url,
      description: { en: technologies, id: technologies },
    }];
  }),
];

export function OpenSource() {
  return (
    <section className="section section-tinted" aria-labelledby="open-source-title">
      <div className="shell open-source-grid">
        <SectionHeading
          eyebrow="GitHub / Open source"
          titleId="open-source-title"
          title="Selected repositories"
        />
        <div className="repo-card" data-scroll-reveal>
          <div className="repo-card-top">
            <GitFork aria-hidden="true" size={27} />
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/CL4Y0101 <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
          <ul data-scroll-reveal="stagger">
            {selectedRepositories.map(({ name, url, description }) => (
              <li key={url}>
                <GitBranch aria-hidden="true" size={17} />
                <div>
                  <strong>{name}</strong>
                  <span><LocalizedText {...description} /></span>
                </div>
                <a href={url} target="_blank" rel="noreferrer" aria-label={name}>
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
