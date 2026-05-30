import { motion } from "framer-motion";
import { companyLogos } from "../constants";

const CompanyLogos = ({ className }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h5 className="tagline mb-6 text-center text-n-1/50">
        Trusted by innovative companies worldwide
      </h5>
      <motion.ul
        className="flex"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {companyLogos.map((logo, index) => (
          <motion.li
            className="flex items-center justify-center flex-1 h-[8.5rem]"
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            whileHover={{ scale: 1.1 }}
          >
            <img src={logo} width={134} height={28} alt={logo} />
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
};

export default CompanyLogos;