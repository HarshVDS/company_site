import { motion } from "framer-motion";
import { loading } from "../assets";

const Generating = ({ className }) => {
  return (
    <motion.div
      className={`flex items-center h-[3.5rem] px-6 bg-n-8/80 rounded-[1.7rem] ${
        className || ""
      } text-base`}
      animate={{
        boxShadow: [
          "0 0 10px rgba(172, 106, 255, 0.1)",
          "0 0 20px rgba(172, 106, 255, 0.3)",
          "0 0 10px rgba(172, 106, 255, 0.1)",
        ],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.img
        className="w-5 h-5 mr-4"
        src={loading}
        alt="Loading"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      Building your solution...
    </motion.div>
  );
};

export default Generating;