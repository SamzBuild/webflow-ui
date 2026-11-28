import { useState } from "react";
import { motion } from "motion/react";
import Section from "../layout/Section";
import Container from "../layout/Container";
import Button from "../ui/Button";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [textarea, setTextarea] = useState("");
  const [error, setError] = useState("");

  function formSubmission(e) {
    e.preventDefault();
    if (email === "") {
      setError("Please Enter You Email");
    } else if (name === "") {
      setError("Please Enter Your Name");
    } else if (textarea === "") {
      setError("Enter your message");
    } else {
      setError("");
      setName("");
      setEmail("");
      setTextarea("");
      setTimeout(() => {
        alert("Form Submitted Successfully");
      }, 1000)
    }
  }
  return (
    <Section>
      <Container>
        <motion.div className="mx-auto max-w-2xl" id="contact">
          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-heading mb-12 text-center text-4xl font-semibold tracking-tight md:text-6xl"
            id="#contact"
          >
            Let's Get In Touch
          </motion.h3>
          <form
            onSubmit={formSubmission}
            className="flex flex-col justify-center"
            noValidate
          >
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
            <Button btnType="submit" text="Get In Touch" style="py-4" />
          </form>
        </motion.div>
      </Container>
    </Section>
  );
};

export default Contact;
