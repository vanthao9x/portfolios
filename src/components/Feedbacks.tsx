import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  companyUrl,
  image,
}: {
  index: number;
  testimonial: string[];
  name: string;
  designation: string;
  company: string;
  companyUrl: string;
  image: string;
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className="relative bg-black-200 pt-10 pb-10 pr-5 pl-5 rounded-3xl xs:w-[320px] w-full"
  >
    <p className="text-white font-black text-[48px]">"</p>

    <div className="mt-1 pb-10">
      <ul className="mt-5 list-disc ml-5 space-y-2">
        {testimonial.map((point: string, index: number) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] pl-1 tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex items-center gap-x-20 sm:gap-x-28 absolute bottom-5 left-5 ">
        <div className="flex-1 ml-5 flex flex-col">
          <p className="text-white font-medium text-[16px]">
            <span className="blue-text-gradient">@</span> {name}
          </p>
          <p className="mt-1 text-secondary text-[12px]">
            {designation} of{" "}
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              {company}
            </a>
          </p>
        </div>

        <img
          src={image}
          alt={`feedback_by-${name}`}
          className="w-12 h-12 rounded-full object-cover mr-4"
        />
      </div>
    </div>
  </motion.div>
);
const Feedbacks = () => {
  return (
    <div
      className={`mt-12 bg-black-100 rounded-[20px] border border-[#9333ea] shadow-[0_0_20px_#9333ea] animate-border-pulse relative before:absolute before:inset-0 before:rounded-[20px] before:border before:border-[#9333ea] before:animate-border-point`}
    >
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[300px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>What others say</p>
          <h2 className={styles.sectionHeadText}>Testimonials</h2>
        </motion.div>
      </div>
      <div
        className={`-mt-20 pb-14 ${styles.paddingX} justify-center flex flex-wrap gap-7`}
      >
        {testimonials.map((testimonial, index) => (
          <FeedbackCard
            key={testimonial.name}
            index={index}
            testimonial={
              Array.isArray(testimonial.testimonial)
                ? testimonial.testimonial
                : [testimonial.testimonial]
            }
            name={testimonial.name}
            designation={testimonial.designation}
            company={testimonial.company}
            companyUrl={testimonial.companyUrl || ""}
            image={testimonial.image}
          />
        ))}
      </div>
    </div>
  );
};

const FeedbacksSection = SectionWrapper(Feedbacks, "feedbacks");
export default FeedbacksSection;
