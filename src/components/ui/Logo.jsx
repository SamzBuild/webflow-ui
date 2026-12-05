import { motion } from "framer-motion";

const Logo = () => {
  return (
    <motion.a
      href="#home"
      whileHover={{
        scale: 1.05,
        y: -8,
        rotate: 2,
      }}
    >
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-black lg:h-16 lg:w-16">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"

            version="1.1"
            id="Capa_1"
            viewBox="0 0 398.528 398.528"
            xmlSpace="preserve"
            className="h-5 w-5 fill-white lg:h-12 lg:w-12"
          >
            <g>
              <path d="M315.232,9.015C311.883,3.276,305.681,0,298.244,0h-91.308c-10.9,0-22.224,7.113-26.93,16.924   L83.17,218.041c-3.162,6.56-2.967,13.518,0.471,19.037c3.463,5.568,9.592,8.811,16.859,8.966l71.662,0.902l-51.877,129.675   c-1.276,3.235-3.959,10.014,0.821,16.981c2.089,3.056,5.674,4.926,9.364,4.926h0.837c6.999,0,11.217-5.308,13.241-7.868   L312.176,180.17c7.153-8.966,4.202-17.013,3.121-19.354c-1.122-2.243-5.625-9.592-17.046-9.592h-53.34l69.8-122.985   C318.37,21.752,318.573,14.729,315.232,9.015z" />
            </g>
          </svg>
        </div>
        <span className="font-heading text-2xl font-semibold md:text-4xl lg:text-6xl">
          FasterUI
        </span>
      </div>
    </motion.a>
  );
};

export default Logo;
