import { useState } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { socialLinks } from "../constants";

const Hero = () => {
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const handleTypedComplete = () => {
    setIsTypingComplete(true);
  };
  return (
    <section className="relative h-screen w-full mx-auto">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[90px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`${styles.heroHeadText} text-white`}
          >
            Hi, I'm{" "}
            <motion.span
              className="text-[#915EFF]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ReactTyped
                strings={["Tuong Nhat"]}
                typeSpeed={100}
                backSpeed={50}
                backDelay={1000}
                loop={false}
                showCursor={false}
                onComplete={handleTypedComplete}
              />
            </motion.span>
          </motion.h1>

          {isTypingComplete && (
            <motion.p
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`${styles.heroSubText} mt-2 text-white-100`}
            >
              A developer creating Web/Mobile applications,
              <br className="sm:block hidden" />
              <ReactTyped
                strings={["always ready to contribute and grow!"]}
                typeSpeed={50}
                backSpeed={25}
                backDelay={1000}
                loop={true}
                showCursor={true}
              />
            </motion.p>
          )}
        </div>
      </div>
      <ComputersCanvas />

      {/* Social Media Icons */}
      <div className="fixed bottom-10 left-10 lg:flex flex-col gap-5 z-10 md:flex hidden">
        {socialLinks.map((social, index) => (
          <motion.a
            key={index}
            href={social.email ? `mailto:${social.email}` : social.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.1,
              y: -5,
              transition: { duration: 0.2 },
            }}
            whileTap={{
              scale: 0.95,
            }}
            initial={{ x: -150, opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              y: [0, -5, 0],
              transition: {
                duration: 2,
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                delay: index * 0.2,
              },
            }}
            className="relative text-white text-3xl cursor-pointer"
          >
            <img
              src={social.icon}
              alt={social.alert}
              className={social.email ? "w-16 h-16 -ml-2" : "w-10 h-10"}
            />
            {/* Particle Effects */}
            <div className="absolute inset-0 -z-10">
              <motion.div
                className="absolute w-3 h-3 bg-[#915EFF] rounded-full blur-md"
                animate={{
                  x: [0, -10, 10, 0],
                  y: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute w-2 h-2 bg-white rounded-full blur-sm"
                animate={{
                  x: [5, -5, 8, -8, 5],
                  y: [5, -5, -8, 8, -5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.a>
        ))}
      </div>

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
