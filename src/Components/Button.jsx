import { motion } from "framer-motion";
import ButtonSvg from "../assets/svg/ButtonSvg";

const Button = ({ className, href, onClick, children, px, white }) => {
  const classes = `button relative inline-flex items-center justify-center h-11 transition-colors hover:text-color-1 ${
    px || "px-7"
  } ${white ? "text-n-8" : "text-n-1"} ${className || ""}`;
  const spanClasses = "relative z-10";

  const renderButton = () => (
    <motion.button
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={
        white
          ? {
              boxShadow: [
                "0 0 10px rgba(172, 106, 255, 0.2)",
                "0 0 20px rgba(172, 106, 255, 0.4)",
                "0 0 10px rgba(172, 106, 255, 0.2)",
              ],
            }
          : {}
      }
      transition={white ? { duration: 2, repeat: Infinity } : {}}
    >
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </motion.button>
  );

  const renderLink = () => (
    <motion.a
      href={href}
      className={classes}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className={spanClasses}>{children}</span>
      {ButtonSvg(white)}
    </motion.a>
  );

  return href ? renderLink() : renderButton();
};

export default Button;