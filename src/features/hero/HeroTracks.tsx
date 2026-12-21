import { TechnologyStrip } from "./TechnologyStrip";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Showcase } from "@/components/motion/Showcase";
import { BuildStage } from "./BuildStage";
import styles from "./hero-tracks.module.css";

const tracks = [
  {
    name: "Property",
    title: "Mindlooms Property",
    href: "#platform",
    summary: "A resident reports a leak. The manager assigns a repair, and both can see when the work is done.",
    link: "Follow a request",
  },
  {
    name: "3D websites",
    title: "Immersive 3D websites",
    href: "#experiences",
    summary: "Buyers can explore a building, switch from daylight to evening and see where each amenity sits.",
    link: "Explore the building",
  },
  {
    name: "Automation",
    title: "Workflow automation",
    href: "/contact?interest=business-software",
    summary: "Route new enquiries to the right person, flag exceptions and keep a record of each decision.",
    link: "Discuss a workflow",
  },
];

export function HeroTracks() {
  return (
    <div id="build" className={`${styles.bridge} pt-8 pb-14 lg:pt-12 lg:pb-20`}>
      <div className="wrap relative">
        <div className={styles.seam} aria-hidden="true" />
        <div className={styles.eyebrowPill}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>Selected capabilities</span>
        </div>
        <h2 data-fx="lines" className="mt-4 text-h1 font-semibold">
          What we build<span className="text-accent">.</span>
        </h2>
        <Showcase label="What we build" labels={tracks.map((track) => track.name)} interval={3.6}>
          {tracks.map(({ title, href, summary, link }, i) => (
            <li key={href}>
              <div>
                <h3 className="text-h2 font-semibold text-fg">{title}</h3>
                <p className="mt-4 max-w-[40ch] text-fg-secondary lg:text-lg">{summary}</p>
                <Link
                  href={href}
                  aria-label={link + " · " + title}
                  className="group mt-5 inline-flex min-h-11 items-center gap-3 rounded-full border border-ink/12 bg-white/85 px-5 py-2.5 text-[0.9375rem] font-medium text-fg shadow-[0_4px_14px_rgba(17,17,17,0.04)] backdrop-blur-md transition-[border-color,background-color,box-shadow] hover:border-copper-soft hover:bg-white lg:mt-8"
                >
                  {link}
                  {i === 2 ? (
                    <ArrowUpRight size={17} aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : (
                    <ArrowDownRight size={17} aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  )}
                </Link>
              </div>
              <BuildStage index={i} />
            </li>
          ))}
        </Showcase>
        <TechnologyStrip />
      </div>
    </div>
  );
}
