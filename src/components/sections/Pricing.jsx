import Section from "../layout/Section";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { pricingRightCard } from "../data/pricingRightCard";
import { MoveRight } from "lucide-react";

const Pricing = () => {
  return (
    <Section id="pricing" className="scroll-mt-24">
      <Container>
        <div className="flex flex-col justify-center gap-24 md:flex-row">
          <div className="flex flex-col gap-12">
            <div>
              <h3 className="mb-6 text-6xl font-semibold tracking-tight xl:text-7xl">
                Pricing
              </h3>
              <p className="max-w-xs text-sm text-black/70">
                One simple monthly price. No hidden costs. Cancel any time.
              </p>
            </div>
            <div className="flex w-full flex-col items-center justify-center gap-6 rounded-md bg-white p-8 md:gap-12">
              <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">
                Let's Schedule <br className="hidden lg:block" /> a Meeting
              </h3>

              <Button
                text="Schedule Meeting"
                href="#contact"
                className="inline-block px-6 py-2"
              />
            </div>
          </div>
          <div className="flex w-full max-w-2xl flex-col items-start justify-between gap-4 rounded-md bg-white px-10 py-8">
            <h3 className="text-2xl font-medium lg:text-4xl">
              {pricingRightCard.title}
            </h3>
            <p className="lg:max-w-md">{pricingRightCard.description}</p>
            <div className="grid grid-cols-1 gap-y-5 font-normal md:text-lg lg:grid-cols-2 lg:gap-x-4">
              {pricingRightCard.advantage.map((content) => {
                return (
                  <li
                    className="flex list-none items-center gap-2"
                    key={content}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20px"
                      height="20px"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="inline"
                    >
                      <path
                        fill="#000000"
                        fillRule="evenodd"
                        d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                      />
                    </svg>
                    {content}
                  </li>
                );
              })}
            </div>
            <div className="w-full flex bg-gray-200 justify-around items-center py-4 rounded-md">
              <p className="text-4xl font-medium">3,280$</p>
              <MoveRight size={38}/>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Pricing;
