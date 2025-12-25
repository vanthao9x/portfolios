import { FC } from "react";
import { motion } from "framer-motion";
import { certificates } from "../constants";
import { FaCertificate } from "react-icons/fa";
import SectionWrapper from "../hoc/SectionWrapper";
import { styles } from "../styles";

// Single Responsibility Principle - Separate interfaces
interface Certificate {
  id: string;
  urlCertificate: string;
  imageUrl: string;
  name: string;
  date: string;
  issuer: string;
}

interface CertificateCardProps {
  cert: Certificate;
  featured?: boolean;
}

// Single Responsibility Principle - Separate components for different card styles
const FeaturedCertificateCard: FC<{ cert: Certificate }> = ({ cert }) => (
  <motion.a
    whileHover={{ scale: 1.02, rotateY: 5 }}
    whileTap={{ scale: 0.98 }}
    href={cert.urlCertificate}
    target="_blank"
    rel="noopener noreferrer"
    className="group bg-white rounded-3xl overflow-hidden transform transition-all duration-500 border border-gray-200 hover:border-purple-300 shadow-lg hover:shadow-2xl relative before:absolute before:inset-0 before:border-2 before:border-transparent before:rounded-3xl before:animate-border-glow"
  >
    <CertificateImage cert={cert} featured />
    <CertificateContent cert={cert} featured />
  </motion.a>
);

const RegularCertificateCard: FC<{ cert: Certificate }> = ({ cert }) => (
  <a
    href={cert.urlCertificate}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-gradient-to-br from-white via-purple-50 to-blue-50 rounded-2xl shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-300 border border-purple-200"
  >
    <CertificateImage cert={cert} />
    <CertificateContent cert={cert} />
  </a>
);

// Open/Closed Principle - Components can be extended without modification
const CertificateImage: FC<{ cert: Certificate; featured?: boolean }> = ({
  cert,
  featured,
}) => (
  <div className="relative overflow-hidden">
    {featured ? (
      <motion.img
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7 }}
        src={cert.imageUrl}
        alt={cert.name}
        className="w-full h-72 object-cover transform group-hover:scale-110 transition-transform duration-700"
      />
    ) : (
      <img
        src={cert.imageUrl}
        alt={cert.name}
        className="w-full h-64 object-cover"
      />
    )}
    <DateBadge date={cert.date} />
  </div>
);

const DateBadge: FC<{ date: string }> = ({ date }) => (
  <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-blue-600 text-white px-4 py-2 rounded-bl-lg shadow-lg">
    {date}
  </div>
);

const CertificateContent: FC<{ cert: Certificate; featured?: boolean }> = ({
  cert,
  featured,
}) => (
  <div
    className={
      featured
        ? "p-8 relative"
        : "p-6 bg-gradient-to-br from-transparent via-purple-50/30 to-blue-50/30"
    }
  >
    <CertificateTitle name={cert.name} featured={featured} />
    <CertificateIssuer issuer={cert.issuer} featured={featured} />
    <CertificateIcon featured={featured} />
  </div>
);

const CertificateTitle: FC<{ name: string; featured?: boolean }> = ({
  name,
  featured,
}) =>
  featured ? (
    <motion.h3
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
    >
      {name}
    </motion.h3>
  ) : (
    <h3 className="text-2xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-blue-700 hover:from-purple-600 hover:to-blue-600 transition-all">
      {name}
    </h3>
  );

const CertificateIssuer: FC<{ issuer: string; featured?: boolean }> = ({
  issuer,
  featured,
}) =>
  featured ? (
    <motion.p
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="text-gray-600 font-medium"
    >
      {issuer}
    </motion.p>
  ) : (
    <p className="text-gray-700 font-medium">{issuer}</p>
  );

const CertificateIcon: FC<{ featured?: boolean }> = ({ featured }) =>
  featured ? (
    <motion.div
      whileHover={{ rotate: 360 }}
      transition={{ duration: 0.7 }}
      className="absolute bottom-6 right-6 bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full animate-bounce shadow-[0_0_15px_rgba(147,51,234,0.5)]"
    >
      <FaCertificate className="h-6 w-6 text-yellow-500" />
    </motion.div>
  ) : (
    <div className="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
      <FaCertificate className="h-6 w-6 text-yellow-500" />
    </div>
  );

// Liskov Substitution Principle - CertificateCard can be either Featured or Regular
const CertificateCard: FC<CertificateCardProps> = ({ cert, featured }) => {
  return featured ? (
    <FeaturedCertificateCard cert={cert} />
  ) : (
    <RegularCertificateCard cert={cert} />
  );
};

// Interface Segregation Principle - Components only depend on what they need
const CertificateHeader: FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    <p className={`${styles.sectionSubText} text-center`}>
      My achievements on the journey to becoming a Fullstack developer
    </p>
    <h2 className={`${styles.sectionHeadText} text-center`}>
      My Certifications
    </h2>
  </motion.div>
);
// Dependency Inversion Principle - High-level components depend on abstractions
const Certificates: FC = () => {
  const featuredCertificates = certificates.slice(0, 2);
  const regularCertificates = certificates.slice(2);

  return (
    <>
      <CertificateHeader />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-7 mt-20">
        {featuredCertificates.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} featured />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {regularCertificates.map((cert) => (
          <CertificateCard key={cert.id} cert={cert} />
        ))}
      </div>
    </>
  );
};

const CertificatesSection = SectionWrapper(Certificates, "certificates");
export default CertificatesSection;
