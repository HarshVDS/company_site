import { motion } from "framer-motion";

export const fadeIn = (direction = "up", delay = 0) => ({
  initial: {
    opacity: 0,
    y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
    x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.25, 0.25, 0.25, 0.75],
    },
  },
  viewport: { once: true, amount: 0.2 },
});

export const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
  viewport: { once: true, amount: 0.2 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.85 },
  whileInView: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: true, amount: 0.2 },
};

export const Reveal = ({ children, className, delay = 0, direction = "up" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: direction === "up" ? 40 : direction === "down" ? -40 : 0, x: direction === "left" ? 40 : direction === "right" ? -40 : 0 }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay, ease: [0.25, 0.25, 0.25, 0.75] }}
  >
    {children}
  </motion.div>
);

export const StaggerContainer = ({ children, className }) => (
  <motion.div
    className={className}
    variants={staggerContainer}
    initial="initial"
    whileInView="whileInView"
    viewport={{ once: true, amount: 0.1 }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className }) => (
  <motion.div
    className={className}
    variants={{
      initial: { opacity: 0, y: 30 },
      whileInView: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      },
    }}
  >
    {children}
  </motion.div>
);

export const HoverScale = ({ children, className, scale = 1.03 }) => (
  <motion.div
    className={className}
    whileHover={{ scale, transition: { duration: 0.3 } }}
  >
    {children}
  </motion.div>
);

export const GlowOnHover = ({ children, className }) => (
  <motion.div
    className={className}
    whileHover={{ boxShadow: "0 0 30px rgba(172, 106, 255, 0.3)" }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export const Float = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
      delay,
    }}
  >
    {children}
  </motion.div>
);
