import { Heart } from "lucide-react";
import Section from "../layout/Section";
import Logo from "../ui/Logo";
import Navlink from "../ui/Navlink";

const Footer = () => {
  return (
    <Section>
      <div className="mx-auto flex w-full max-w-440 flex-col items-center justify-between rounded-4xl bg-white p-24 xl:flex-row">
        <div className="flex flex-col items-start gap-24">
          <Logo />
          <p className="font-inter max-w-md text-xl text-black/70">
            A practice clone of figma file by samzBuild, built in React.
            FasterUI is a fictional agency and all content is placeholder.
          </p>
          <p className="flex items-center justify-center gap-2">
            <span className="inline-block">
              <Heart />
            </span>
            Made with love
          </p>
        </div>
        <div>
          <Navlink className="mt-10 flex-col xl:flex-row" />
        </div>
      </div>
    </Section>
  );
};

export default Footer;
