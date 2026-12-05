import { motion } from "motion/react";

const Navlink = ({ className="" }) => {
  const navs = [
    {
      name: "Home",
      link: "#home",
    },
    {
      name: "Pricing",
      link: "#pricing",
    },
    {
      name: "Recent Works",
      link: "#works",
    },
    {
      name: "Services",
      link: "#services",
    },
  ];
  return (
    <ul
      className={`flex gap-20 rounded-lg bg-white/80 px-20 py-6 text-2xl text-neutral-400 backdrop-blur-sm ${className}`}
    >
      {navs.map((nav, idx) => {
        return (
          <li key={idx}>
            <motion.a
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              className="hover:text-secondary/90 inline-block transition-transform duration-300 hover:-translate-y-1 hover:font-medium"
              href={nav.link}
            >
              {nav.name}
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
};

export default Navlink;
