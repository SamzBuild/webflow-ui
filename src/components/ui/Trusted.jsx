import Section from "../layout/Section";
import Container from "../layout/Container";
import { easeInOut, motion } from "motion/react";
import group from "../../assets/images/Group.webp";

const Trusted = () => {
  return (
    <Section>
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, ease: easeInOut }}
          viewport={{ once: true }}
          className="mx-auto flex w-fit flex-col items-center justify-center gap-4 rounded-md bg-neutral-50 px-12 py-4 xl:flex-row xl:gap-16"
        >
          <div>
            <img
              src={group}
              alt="Group of happy customers"
              className="h-auto w-36 object-cover lg:w-56"
            />
          </div>
          <div>
            <h3 className="text-xl font-semibold md:text-2xl xl:text-4xl">
              5.0 <span className="text-black/30">Based On </span>145
              <span className="text-black/30"> Reviews</span>
            </h3>
            <span>⭐⭐⭐⭐⭐</span>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};

export default Trusted;
