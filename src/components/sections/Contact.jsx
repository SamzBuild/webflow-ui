import { useState } from "react";
import { motion } from "motion/react";
import Section from "../layout/Section";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { whatsappLink } from "../data/constants";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [textarea, setTextarea] = useState("");
  const [error, setError] = useState("");

  function formSubmission(e) {
    e.preventDefault();
    if (email === "") {
      setError("Please Enter You Email");
    } else if (!email.includes("@")) {
      setError("Please Enter a Valid Email");
    } else if (name === "") {
      setError("Please Enter Your Name");
    } else if (textarea === "") {
      setError("Enter your message");
    } else {
      setError("");
      setName("");
      setEmail("");
      setTextarea("");
      const message = `Hi FasterUI, I'm ${name} (${email}).\n\n${textarea}`;
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    }
  }
  return (
    <Section>
      <Container>
        <motion.div className="mx-auto max-w-2xl scroll-mt-24" id="contact">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-heading mb-12 text-center text-4xl font-semibold tracking-tight md:text-6xl"
            id="contact"
          >
            Let's Get In Touch
          </motion.h3>
          <form onSubmit={formSubmission} className="flex flex-col" noValidate>
            <label htmlFor="email" className="font-medium">
              email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              value={email}
              className="mb-4 rounded-md bg-transparent px-8 py-4 ring-2 ring-gray-300"
              placeholder="example@email.com"
            />

            <label htmlFor="name" className="font-medium">
              name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              onChange={(e) => {
                setName(e.target.value);
              }}
              value={name}
              className="mb-4 rounded-md bg-transparent px-8 py-4 ring-2 ring-gray-300"
              placeholder="full Name"
            />

            <label htmlFor="message" className="font-medium">
              message
            </label>
            <textarea
              onChange={(e) => {
                setTextarea(e.target.value);
              }}
              value={textarea}
              name="message"
              id="message"
              rows="10"
              className="mb-4 rounded-md bg-transparent px-8 py-4 ring-2 ring-gray-300"
              placeholder="write your message..."
            ></textarea>
            {error && <p className="text-red-400">{error}</p>}
            <Button
              btnType="submit"
              text="Get In Touch"
              className="inline-block px-8 py-4"
            />
            <p className="text-sm text-gray-500">This opens WhatsApp</p>
          </form>
        </motion.div>
      </Container>
    </Section>
  );
};

export default Contact;
