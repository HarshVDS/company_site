import { motion } from "framer-motion";
import Section from "./Section";
import { socials } from "../constants";

const Footer = () => {
  return (
    <Section crosses className="!px-0 !py-10" id="contact">
      <div className="container flex sm:justify-between justify-center items-center gap-10 max-sm:flex-col">
        <motion.p
          className="caption text-n-4 lg:block"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          © {new Date().getFullYear()} SHS TechLab. All rights reserved.
        </motion.p>

        <motion.ul
          className="flex gap-5 flex-wrap"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {socials.map((item) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              className="flex items-center justify-center w-10 h-10 bg-n-7 rounded-full transition-colors hover:bg-n-6"
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
              }}
              whileHover={{
                scale: 1.2,
                boxShadow: "0 0 20px rgba(172, 106, 255, 0.4)",
                backgroundColor: "#252134",
              }}
              whileTap={{ scale: 0.9 }}
            >
              <img src={item.iconUrl} width={16} height={16} alt={item.title} />
            </motion.a>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
};

export default Footer;