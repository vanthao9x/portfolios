import { motion } from "framer-motion";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import ShuffleCards from "./ShuffleCards";

const About = () => {
  return (
    <>
      <div className="flex flex-row gap-7">
        <div className="flex-[6]">
          <motion.div variants={textVariant(0)}>
            <p className={styles.sectionSubText}>Introduction</p>
            <h2 className={styles.sectionHeadText}>Overview</h2>
          </motion.div>

          <motion.p
            variants={fadeIn("left", "spring", 0.1, 1)}
            className="mt-4 text-secondary text-[17px] leading-[30px]"
          >
            I'm a software developer with experience in TypeScript and
            JavaScript. The technologies that are my strengths includes
            <span className="font-semibold text-white-100">
              {" "}
              Express.js, NestJs, React, Next.js, Laravel, MySQL & MongoDB
            </span>
            . I'm a quick learner and collaborate closely with team members to
            create efficient, scalable solutions.
          </motion.p>

          <motion.p
            variants={fadeIn("right", "spring", 0.2, 1)}
            className="mt-4 text-secondary text-[17px] leading-[30px]"
          >
            I can also fully build a mobile application with my knowledge of
            <span className="font-semibold text-white-100">
              {" "}
              Java, React Native, and Flutter
            </span>
            . In addition, I am considered as a proactive individual, high
            independence with good communication and problem-solving.
          </motion.p>

          <motion.p
            variants={fadeIn("up", "spring", 0.3, 1)}
            className="mt-6 text-secondary text-[19px] leading-[30px] italic text-center"
          >
            "I don't just code, I solve problems with code. So give me your
            challenges, and I'll transform it into an elegant solution with
            passion and expertise."
          </motion.p>
        </div>
        <motion.div
          variants={textVariant(0.5)}
          className="flex-[3] hidden md:flex items-center justify-center"
        >
          <ShuffleCards />
        </motion.div>
      </div>
    </>
  );
};

const AboutSection = SectionWrapper(About, "about");

export default AboutSection;
