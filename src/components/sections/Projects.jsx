import Section from "../layout/Section";
import mintro from "../../assets/images/mintro.webp";
import adworks from "../../assets/images/adworks.webp";
import samzbuild from "../../assets/images/samzbuild.webp";
import bg from "../../assets/images/bg.webp";
import { easeInOut, motion } from "motion/react";

const Projects = () => {
  return (
    <Section id="works" className="scroll-mt-24">
      <div>
        <img src={bg} alt="" className="absolute top-0 xl:left-250" />
      </div>
      <motion.h2
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, ease: easeInOut }}
        viewport={{ once: true }}
        className="font-heading mb-6 text-center text-4xl font-bold capitalize md:text-6xl xl:text-8xl"
      >
        Our Recent Work
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, ease: easeInOut }}
        viewport={{ once: true }}
        className="text-md mx-auto mb-10 max-w-xs text-center text-black/70 md:max-w-md xl:max-w-xl xl:text-2xl"
      >
        A few of the websites we have built. Each one loads fast and makes it
        easy for visitors to get in touch.
      </motion.p>
      <div
        className="relative flex flex-col items-center justify-center gap-10 md:overflow-x-scroll xl:flex-row"
        id="projects"
      >
        <div className="flex w-full max-w-5xl shrink-0 items-center justify-center rounded-md bg-white p-8">
          <img
            src={mintro}
            alt="mintro - Food landing page"
            className="w-full rounded-md"
          />
        </div>
        <div className="flex w-full max-w-5xl shrink-0 items-center justify-center rounded-md bg-white p-8">
          <img
            src={samzbuild}
            alt="samzbuild - Portfolio website"
            className="w-full rounded-md"
          />
        </div>
        <div className="flex w-full max-w-5xl shrink-0 items-center justify-center rounded-md bg-white p-8">
          <img
            src={adworks}
            alt="adworks - Advertising website"
            className="w-full rounded-md"
          />
        </div>
      </div>
    </Section>
  );
};

export default Projects;
