import { Atom, Box, CodeXml, Database, Layers, Orbit, PanelsTopLeft, Spline } from "lucide-react";
import styles from "./technology.module.css";

const technologies = [
  { name: "Next.js", icon: PanelsTopLeft },
  { name: "React", icon: Atom },
  { name: "TypeScript", icon: CodeXml },
  { name: "PostgreSQL", icon: Database },
  { name: "Three.js", icon: Box },
  { name: "WebGL", icon: Orbit },
  { name: "GSAP", icon: Spline },
  { name: "Tailwind CSS", icon: Layers },
];

export function TechnologyStrip() {
  return (
    <div className={styles.strip}>
      <p className="mono-label text-center text-muted">Technology behind this site</p>
      <div className={styles.belt}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {technologies.map(({ name, icon: Icon }) => (
              <li key={name}>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
