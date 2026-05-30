import { motion } from "framer-motion";
import { brainwaveSymbol, check } from "../assets";
import { collabApps, collabContent, collabText } from "../constants";
import Button from "./Button";
import Section from "./Section";
import { LeftCurve, RightCurve } from "./design/Collaboration";

const Collaboration = () => {
  return (
    <Section crosses id="process">
      <div className="container lg:flex">
        <motion.div
          className="max-w-[25rem]"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="h2 mb-4 md:mb-8">
            Our Process for Delivering Excellence
          </h2>

          <motion.ul
            className="max-w-[22rem] mb-10 md:mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            {collabContent.map((item) => (
              <motion.li
                className="mb-3 py-3"
                key={item.id}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                }}
              >
                <div className="flex items-center">
                  <motion.img
                    src={check}
                    width={24}
                    height={24}
                    alt="check"
                    whileHover={{ scale: 1.3, rotate: 10 }}
                  />
                  <h6 className="body-2 ml-5">{item.title}</h6>
                </div>
                {item.text && (
                  <p className="body-2 mt-3 text-n-4">{item.text}</p>
                )}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button>Start your project</Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="lg:ml-auto xl:w-[38rem] mt-4"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.p
            className="body-2 mb-8 text-n-4 md:mb-16 lg:mb-32 lg:w-[22rem] lg:mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {collabText}
          </motion.p>

          <motion.div
            className="relative left-1/2 flex w-[22rem] aspect-square border border-n-6 rounded-full -translate-x-1/2 scale:75 md:scale-100"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex w-60 aspect-square m-auto border border-n-6 rounded-full">
              <motion.div
                className="w-[6rem] aspect-square m-auto p-[0.2rem] bg-conic-gradient rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="flex items-center justify-center w-full h-full bg-n-8 rounded-full">
                  <motion.img
                    src={brainwaveSymbol}
                    width={48}
                    height={48}
                    alt="SHS TechLab"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </motion.div>
            </div>

            <ul>
              {collabApps.map((app, index) => (
                <li
                  key={app.id}
                  className={`absolute top-0 left-1/2 h-1/2 -ml-[1.6rem] origin-bottom rotate-${
                    index * 45
                  }`}
                >
                  <motion.div
                    className={`relative -top-[1.6rem] flex w-[3.2rem] h-[3.2rem] bg-n-7 border border-n-1/15 rounded-xl -rotate-${
                      index * 45
                    }`}
                    whileHover={{
                      scale: 1.3,
                      boxShadow: "0 0 20px rgba(172,106,255,0.5)",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      className="m-auto"
                      width={app.width}
                      height={app.height}
                      alt={app.title}
                      src={app.icon}
                    />
                  </motion.div>
                </li>
              ))}
            </ul>

            <LeftCurve />
            <RightCurve />
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Collaboration;