import { TechnologyStrip } from "./TechnologyStrip";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Showcase } from "@/components/motion/Showcase";
import { BuildIllustration } from "./BuildIllustration";

const tracks = [
  {
    name: "Property", title: "Mindlooms Property", href: "#platform",
    summary: "A resident reports a leak. The manager assigns a repair, and both can see when the work is done.",
    link: "Follow a request",
  },
  {
    name: "3D websites", title: "Immersive 3D websites", href: "#experiences",
    summary: "Buyers can explore a building, switch from daylight to evening and see where each amenity sits.",
    link: "Explore the building",
  },
  {
    name: "Automation", title: "Workflow automation", href: "/contact?interest=business-software",
    summary: "Route new enquiries to the right person, flag exceptions and keep a record of each decision.",
    link: "Discuss a workflow",
  },
];

export function HeroTracks() {
  return (
    <div id="build" data-theme="dark" className="bg-bg py-14 text-fg lg:py-20">
      <div className="wrap">
        <h2 data-fx="lines" className="text-h1 font-semibold">What we build<span className="text-accent">.</span></h2>
        <Showcase label="What we build" labels={tracks.map(track => track.name)}>
          {tracks.map(({ title, href, summary, link }, i) => (
            <li key={href}>
              <div>
                <h3 className="text-h2 font-semibold">{title}</h3>
                <p className="mt-4 max-w-[40ch] text-fg-secondary lg:text-lg">{summary}</p>
                <Link href={href} aria-label={link + " · " + title}
                  className="group mt-5 inline-flex min-h-11 items-center gap-3 border-b border-accent font-medium text-champagne hover:text-fg lg:mt-8">
                  {link}
                  {i === 2 ? <ArrowUpRight size={18} aria-hidden="true" /> :
                    <ArrowDownRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />}
                </Link>
              </div>
              <BuildIllustration index={i} />
            </li>
          ))}
        </Showcase>
        <TechnologyStrip />
      </div>
    </div>
  );
}
