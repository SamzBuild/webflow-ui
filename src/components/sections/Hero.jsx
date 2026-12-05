import Container from "../layout/Container";
import Button from "../ui/Button";
import heroBackground from "../../assets/images/heroBackground.webp";
import { easeInOut, motion } from "motion/react";

const Hero = () => {
  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
      id="home"
    >
      <Container>
        <div className="mx-auto w-full text-center md:max-w-xl lg:max-w-3xl xl:max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, ease: easeInOut }}
            className="font-heading mb-4 text-4xl font-semibold tracking-tight text-[#252432] capitalize md:text-6xl lg:mb-10 lg:text-8xl lg:leading-24 xl:text-9xl xl:leading-28"
          >
            Fast websites that turn visitors into customers
          </motion.h1>

          <Button
            className="inline-block px-16 py-4 lg:text-3xl"
            text="Get in Touch"
            variant="dark"
            href="#contact"
          />
        </div>
      </Container>
    </div>
  );
};

export default Hero;
