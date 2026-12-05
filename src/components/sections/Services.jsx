import Container from "../layout/Container";
import Section from "../layout/Section";
import { easeInOut, motion } from "motion/react";
import { servicesData } from "../data/serviceData";

const Services = () => {
  return (
    <Section id="services" className="scroll-mt-24">
      <Container>
        <motion.h2
          initial={{ opacity: 0, x: 200 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5, ease: easeInOut }}
          className="font-heading mb-6 text-4xl font-bold md:text-6xl xl:mb-20 xl:text-8xl"
        >
          What We Do
        </motion.h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:grid-rows-2 lg:gap-6">
          {servicesData.map((content) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, ease: easeInOut }}
                viewport={{ once: true, amount: 0.3 }}
                className="flex flex-col justify-center gap-4 rounded-md border border-black/10 bg-white px-4 py-8 shadow-md md:items-center lg:col-span-1 lg:items-start xl:px-12 xl:py-16"
                key={content.title}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-gray-100 md:h-12 md:w-12">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"

                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6 md:h-12 md:w-12"
                  >
                    <path
                      d="M12 4V5M12 19V20M5.07178 8L5.9378 8.5M18.0622 15.5L18.9282 16M18.9282 7.99999L18.0622 8.49999M5.93781 15.5L5.07178 16M16 12C16 9.79086 14.2091 8 12 8C9.79084 8 7.99998 9.79086 7.99998 12C7.99998 14.2091 9.79084 16 12 16C14.2091 16 16 14.2091 16 12Z"
                      stroke="#252432"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-semibold md:text-3xl">
                  {content.title}
                </h3>
                <p className="font-inter mt-auto w-full text-base text-black/70 md:max-w-lg md:text-center md:text-lg lg:text-start">
                  {content.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};

export default Services;
