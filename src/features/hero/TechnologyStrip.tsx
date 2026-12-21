import { Box, Building2, CodeXml, Compass, Cpu, Database, Layers, Orbit } from "lucide-react";
import styles from "./technology.module.css";

const capabilities = [
  { name: "Society Platforms", icon: Building2 },
  { name: "Interactive 3D", icon: Box },
  { name: "AI Automation", icon: Cpu },
  { name: "WebGL Experiences", icon: Orbit },
  { name: "Custom Software", icon: CodeXml },
  { name: "Real Estate Tech", icon: Compass },
  { name: "Cloud Systems", icon: Database },
  { name: "Product Design", icon: Layers },
];

export function TechnologyStrip() {
  return (
    <div className={styles.strip}>
      <p className="mono-label text-center text-muted">What we work across</p>
      <div className={styles.belt}>
        {[0, 1].map(copy => (
          <ul key={copy} aria-hidden={copy === 1}>
            {capabilities.map(({ name, icon: Icon }) => (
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
