import Container from "../layout/Container";
import Section from "../layout/Section";
import { faqs } from "../data/FAQdata";
import faqBg from "../../assets/images/faqBg.webp";

const FAQ = () => {
  return (
    <Section>
      <Container>
        <div className="flex flex-col items-center justify-between sm:gap-8 md:gap-0 lg:flex-row lg:py-24">
          <div className="flex items-center justify-center">
            <img
              src={faqBg}
              alt="Frequently Asked Questions"
              className="absolute -top-5 left-0 max-w-36 md:top-10 lg:top-36 xl:top-0 xl:max-w-full"
            />
            <h2 className="font-heading mb-5 text-3xl font-bold tracking-tight md:text-6xl">
              Frequently <br className="hidden md:block" /> Asked{" "}
              <br className="hidden md:block" />
              Questions
            </h2>
          </div>
          <div>
            {faqs.map((content) => {
              return (
                <details
                  className="mt-4 w-full rounded-md bg-white px-8 py-2 md:w-xl"
                  key={content.question}
                >
                  {content.description}

                  <summary className="rounded-md bg-white py-2 font-medium">
                    <p>{content.question}</p>
                  </summary>
                </details>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default FAQ;
