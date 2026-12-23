import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Button from "../components/ui/Button.jsx";
import Footer from "../components/layout/Footer.jsx";
import StretchText from "../components/ui/StretchText.jsx";
import Transition from "../components/layout/Transition.jsx";

// Your EmailJS account. These three are meant to be public.
const emailService = "service_ioajmro";
const emailTemplate = "template_p6xp81a";
const emailPublicKey = "7TIiBYI_wcmDsrFs9";

const emptyAnswers = { name: "", topic: "", email: "" };

// Returns the names of the blanks that still need an answer
const findMissing = (answers) => {
  const missing = [];

  if (answers.name.trim() === "") {
    missing.push("name");
  }

  if (answers.topic.trim() === "") {
    missing.push("topic");
  }

  // Something, then @, then something with a dot in it
  if (!/^\S+@\S+\.\S+$/.test(answers.email.trim())) {
    missing.push("email");
  }

  return missing;
};

// A blank inside the sentence
const Blank = ({ className, ...otherProps }) => {
  return (
    <input
      className={`w-full max-w-full border-b-3 border-ink px-[0.1em] pb-[0.04em] leading-[1.2] transition-colors duration-300 placeholder:font-normal placeholder:text-[#3d5866] focus:bg-white focus:outline-none aria-invalid:border-dashed aria-invalid:bg-white/50 aria-invalid:focus:bg-white ${className}`}
      {...otherProps}
    />
  );
};

const Contact = ({ isFirstVisit }) => {
  const form = useRef(null);
  const [answers, setAnswers] = useState(emptyAnswers);
  const [missing, setMissing] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  // Wait for the curtain to lift, unless this is the first page
  const start = isFirstVisit ? 0.2 : 1.1;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setAnswers({ ...answers, [name]: value });

    // Stop marking this blank as soon as someone types in it
    setMissing(missing.filter((blank) => blank !== name));
    setStatus("");
  };

  const handleSubmit = async (event) => {
    // Without this, the browser would reload the page
    event.preventDefault();

    if (isSending) {
      return;
    }

    const stillMissing = findMissing(answers);
    setMissing(stillMissing);

    // Point to the first blank that needs an answer
    if (stillMissing.length > 0) {
      const firstMissing = stillMissing[0];
      const onlyEmailIsWrong =
        firstMissing === "email" && answers.email.trim() !== "";

      form.current.elements[firstMissing].focus();
      setStatus(
        onlyEmailIsWrong
          ? "That email doesn’t look right."
          : "Fill in the blanks first.",
      );
      return;
    }

    setIsSending(true);
    setStatus("");

    // These names match the blanks in your EmailJS template
    const message = {
      form_name: answers.name.trim(),
      form_email: answers.email.trim(),
      form_message: answers.topic.trim(),
    };

    try {
      await emailjs.send(emailService, emailTemplate, message, emailPublicKey);
      setAnswers(emptyAnswers);
      setStatus("Sent. Thank you! I’ll write back soon.");
    } catch (error) {
      // Keep the answers, so nobody has to type them again
      console.error("The message was not sent:", error);
      setStatus("That didn’t send. Try again, or find me on LinkedIn below.");
    }

    setIsSending(false);
  };

  // The parts every blank shares
  const connect = (name) => {
    return {
      name,
      value: answers[name],
      onChange: handleChange,
      "aria-invalid": missing.includes(name),
    };
  };

  return (
    <>
      <main className="min-h-svh bg-brand px-[clamp(20px,4.4vw,72px)] pt-[clamp(110px,13vw,180px)] pb-17.5">
        <StretchText
          text="Let’s talk"
          delay={start}
          className="-ml-[0.04em] text-[clamp(76px,14.6vw,270px)] leading-[0.88] tracking-[-0.05em]"
        />

        <form ref={form} onSubmit={handleSubmit} noValidate>
          <p className="mt-[clamp(36px,5vw,72px)] mb-10 max-w-[25em] text-[clamp(24px,3.1vw,50px)] leading-[1.65] font-semibold tracking-[-0.02em]">
            Hi David, I’m{" "}
            <Blank
              {...connect("name")}
              aria-label="Your name"
              placeholder="your name"
              autoComplete="name"
              className="sm:w-[7em]"
            />{" "}
            and I’d like to talk about{" "}
            <Blank
              {...connect("topic")}
              aria-label="What you want to talk about"
              placeholder="a role, a project, anything"
              className="sm:w-[11.5em]"
            />
            <span className="hidden sm:inline">.</span> You can reach me at{" "}
            <Blank
              {...connect("email")}
              type="email"
              aria-label="Your email"
              placeholder="your email"
              autoComplete="email"
              className="sm:w-[11.5em]"
            />
            <span className="hidden sm:inline">.</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button type="submit" aria-disabled={isSending}>
              {isSending ? "Sending" : "Send it"}
            </Button>
            <p role="status" className="font-semibold">
              {status}
            </p>
          </div>
        </form>
      </main>

      <Footer showTalkLink={false} />
    </>
  );
};

export default Transition(Contact);
