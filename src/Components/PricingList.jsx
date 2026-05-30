import { motion } from "framer-motion";
import { check } from "../assets";
import { pricing } from "../constants";
import Button from "./Button";

const PricingList = () => {
  return (
    <motion.div
      className="flex gap-[1rem] max-lg:flex-wrap"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.15 } },
      }}
    >
      {pricing.map((item) => (
        <motion.div
          key={item.id}
          className="w-[19rem] max-lg:w-full h-full px-6 bg-n-8 border border-n-6 rounded-[2rem] lg:w-auto even:py-14 odd:py-8 odd:my-4 [&>h4]:first:text-color-2 [&>h4]:even:text-color-1 [&>h4]:last:text-color-3"
          variants={{
            hidden: { opacity: 0, y: 40, scale: 0.95 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.5, ease: "easeOut" },
            },
          }}
          whileHover={{
            y: -10,
            boxShadow: "0 20px 40px rgba(172, 106, 255, 0.15)",
            borderColor: "rgba(172, 106, 255, 0.3)",
            transition: { duration: 0.3 },
          }}
        >
          <h4 className="h4 mb-4">{item.title}</h4>

          <p className="body-2 min-h-[4rem] mb-3 text-n-1/50">
            {item.description}
          </p>

          <div className="flex items-center h-[5.5rem] mb-6">
            {item.price && (
              <>
                <div className="h3">$</div>
                <div className="text-[5.5rem] leading-none font-bold">
                  {item.price}
                </div>
              </>
            )}
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              className="w-full mb-6"
              href={item.price ? "#contact" : "mailto:hello@shstechlab.com"}
              white={!!item.price}
            >
              {item.price ? "Get started" : "Contact us"}
            </Button>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {item.features.map((feature, index) => (
              <motion.li
                key={index}
                className="flex items-start py-5 border-t border-n-6"
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                }}
                whileHover={{ x: 5 }}
              >
                <motion.img
                  src={check}
                  width={24}
                  height={24}
                  alt="Check"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                />
                <p className="body-2 ml-4">{feature}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default PricingList;