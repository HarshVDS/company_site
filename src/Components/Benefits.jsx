import { motion } from "framer-motion";
import { benefits } from "../constants";
import Heading from "./Heading";
import Section from "./Section";
import Arrow from "../assets/svg/Arrow";
import { GradientLight } from "./design/Benefits";
import ClipPath from "../assets/svg/ClipPath";

const Benefits = () => {
  return (
    <Section id="services">
      <div className="container relative z-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Heading
            className="md:max-w-md lg:max-w-2xl"
            title="Comprehensive Tech Services for Your Business"
          />
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-10 mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          {benefits.map((item) => (
            <motion.div
              className="block relative p-0.5 bg-no-repeat bg-[length:100%_100%] md:max-w-[24rem]"
              style={{
                backgroundImage: `url(${item.backgroundUrl})`,
              }}
              key={item.id}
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
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              <motion.div
                className="relative z-2 flex flex-col min-h-[22rem] p-[2.4rem] pointer-events-none"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h5 className="h5 mb-5">{item.title}</h5>
                <p className="body-2 mb-6 text-n-3">{item.text}</p>
                <div className="flex items-center mt-auto">
                  <motion.img
                    src={item.iconUrl}
                    width={48}
                    height={48}
                    alt={item.title}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <motion.p className="ml-auto font-code text-xs font-bold text-n-1 uppercase tracking-wider flex items-center gap-2">
                    Learn more
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Arrow />
                    </motion.span>
                  </motion.p>
                </div>
              </motion.div>

              {item.light && <GradientLight />}

              <div
                className="absolute inset-0.5 bg-n-8"
                style={{ clipPath: "url(#benefits)" }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 transition-opacity hover:opacity-10"
                  whileHover={{ opacity: 0.15 }}
                >
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      width={380}
                      height={362}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </motion.div>
              </div>

              <ClipPath />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default Benefits;