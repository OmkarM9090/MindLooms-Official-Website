import { Check } from "lucide-react";
import { Showcase } from "@/components/motion/Showcase";
import { processSteps } from "@/config/content";
import { Blueprint } from "./Blueprint";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-porcelain py-14 lg:py-20">
      <div className="wrap">
        <p className="eyebrow">How we work</p>
        <h2 id="process-title" data-fx="lines" className="mt-5 max-w-[22ch] text-h1 font-semibold">
          From the first question to a working product.
        </h2>
        <Showcase label="How we work" labels={["Discover", "Build", "Refine"]}>
          {processSteps.map((stage, i) => (
            <li key={stage.n} id={`stage-${i}`}>
              <div>
                <h3 className="text-h2 font-semibold">{stage.title}</h3>
                <p className="mt-4 max-w-[45ch] text-fg-secondary lg:text-lg">{stage.text}</p>
                <ul className="mt-5 space-y-2 text-[.9375rem] lg:mt-7">
                  {stage.gets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 shrink-0 text-mineral" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[min(34rem,54svh)]">
                <Blueprint stage={i} />
              </div>
            </li>
          ))}
        </Showcase>
      </div>
    </section>
  );
}
