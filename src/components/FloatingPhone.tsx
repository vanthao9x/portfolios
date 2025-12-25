import { motion } from "framer-motion";
import { FiBatteryCharging, FiWifi } from "react-icons/fi";
import { logo } from "../assets";

const FloatingPhone = () => {
  return (
    <div
      style={{
        transformStyle: "preserve-3d",
        transform: "rotateY(-30deg) rotateX(15deg)",
      }}
      className="rounded-[24px] bg-violet-500 hidden md:block"
    >
      <motion.div
        initial={{
          transform: "translateZ(8px) translateY(-2px)",
        }}
        animate={{
          transform: "translateZ(32px) translateY(-8px)",
        }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          duration: 2,
          ease: "easeInOut",
        }}
        className="relative h-72 w-44 md:h-96 md:w-56 rounded-[24px] border-2 border-b-4 border-r-4 border-white border-l-neutral-200 border-t-neutral-200 p-1 pl-[3px] pt-[3px]"
      >
        <HeaderBar />
        <Screen />
      </motion.div>
    </div>
  );
};

const HeaderBar = () => {
  return (
    <>
      <div className="absolute left-[50%] top-2.5 z-10 h-2 w-12 md:w-16 -translate-x-[50%] rounded-md bg-neutral-900"></div>
      <div className="absolute right-3 top-2 z-10 flex gap-2">
        <FiWifi className="text-neutral-600" />
        <FiBatteryCharging className="text-neutral-600" />
      </div>
    </>
  );
};

const Screen = () => {
  return (
    <div className="relative z-0 grid h-full w-full place-content-center overflow-hidden rounded-[20px] bg-white">
      <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-violet-500 shadow-lg shadow-violet-500/50 animate-bounce">
        <img src={logo} alt="avatar" className="w-full h-full object-cover" />
      </div>

      <button
        onClick={() => {
          const element = document.getElementById("contact");
          element?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-4 left-4 right-4 z-10 rounded-lg border-[1px] bg-white py-1.5 md:py-2 text-xs md:text-sm font-medium text-violet-500 backdrop-blur 
        transition-all duration-300 
        hover:bg-violet-500 hover:text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/50
        active:scale-[2]
        animate-pulse
        border-violet-500/50
        shadow-md"
      >
        Contact me!
      </button>
      <div className="absolute -bottom-72 left-[50%] h-72 w-72 md:h-96 md:w-96 -translate-x-[50%] rounded-full bg-violet-500" />
    </div>
  );
};

export default FloatingPhone;
