import { motion, useReducedMotion } from "framer-motion";
import Button from "../components/ui/Button.jsx";
import Footer from "../components/layout/Footer.jsx";
import InkText from "../components/ui/InkText.jsx";
import ProjectList from "../components/home/ProjectList.jsx";
import RoleSwitcher from "../components/home/RoleSwitcher.jsx";
import StretchText from "../components/ui/StretchText.jsx";
import TextLink from "../components/ui/TextLink.jsx";
import Transition from "../components/layout/Transition.jsx";

const roles = ["developer", "data engineer", "student", "problem solver"];
const smooth = [0.22, 1, 0.36, 1];

// Fades something in while it moves up a little
const RiseIn = ({ delay, className, children }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: smooth }}
    >
      {children}
    </motion.div>
  );
};

// Fills the screen on the first visit, then leaves to make room for the name
const Hello = () => {
  return (
    <p
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center pl-[clamp(20px,4.4vw,72px)] text-[25vw] leading-[0.9] font-extrabold tracking-[-0.05em] [font-stretch:108%] sm:text-[15.2vw]"
    >
      <span>
        {["Hello", "there!"].map((word, wordIndex) => (
          <span key={word}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((letter, index) => (
                <span
                  key={index}
                  className="inline-block overflow-y-clip pb-[0.12em]"
                >
                  <motion.span
                    className="inline-block"
                    initial={{ y: "115%" }}
                    animate={{ y: ["115%", "0%", "0%", "-115%"] }}
                    transition={{
                      duration: 1.6,
                      delay: (wordIndex * 5 + index) * 0.025,
                      times: [0, 0.45, 0.7, 1],
                      ease: ["circOut", "linear", "easeIn"],
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </p>
  );
};

const Home = ({ isFirstVisit }) => {
  const prefersLessMotion = useReducedMotion();
  const saysHello = isFirstVisit && !prefersLessMotion;

  // Wait for "Hello there!" on the first visit, or for the curtain after that
  const start = saysHello ? 1.5 : 1.1;

  return (
    <>
      <main>
        <section className="relative flex min-h-svh flex-col justify-between gap-8 overflow-hidden bg-brand px-[clamp(20px,4.4vw,72px)] pt-24 pb-[clamp(28px,5vh,56px)]">
          {saysHello && <Hello />}

          <div className="my-auto font-bold tracking-tight [font-stretch:118%]">
            <RiseIn delay={start}>
              <p className="text-[clamp(22px,2.7vw,42px)] leading-tight">
                Hello there, my name is
              </p>
            </RiseIn>

            <StretchText
              text="David Park"
              delay={start + 0.1}
              className="mt-[0.1em] mb-[0.16em] -ml-[0.04em] text-[27vw] leading-[0.92] tracking-[-0.045em] sm:text-[clamp(84px,13.4vw,250px)]"
            />

            <RiseIn delay={start + 0.5}>
              <p className="flex items-center gap-[0.45em] text-[clamp(24px,4.3vw,72px)] leading-none whitespace-nowrap">
                I’m a <RoleSwitcher roles={roles} />
              </p>
            </RiseIn>
          </div>

          <RiseIn
            delay={start + 0.7}
            className="flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Button to="/projects">See projects</Button>
            <TextLink to="/about">More about me</TextLink>
          </RiseIn>
        </section>

        <section className="px-[clamp(20px,4.4vw,72px)] py-[clamp(90px,15vw,220px)]">
          <InkText text="I build software and data projects that people can actually use." />
        </section>

        <section className="px-[clamp(20px,4.4vw,72px)] pb-[clamp(80px,10vw,150px)]">
          <h2 className="text-[clamp(28px,3.4vw,52px)]">Selected projects</h2>
          <ProjectList />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Transition(Home);
