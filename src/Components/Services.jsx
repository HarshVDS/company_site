import { motion } from "framer-motion";
import Section from "./Section";
import Heading from "./Heading";
import { service1, service2, service3, check } from "../assets";
import { shsServices, shsServicesIcons } from "../constants";
import {
  PhotoChatMessage,
  Gradient,
  VideoBar,
  VideoChatMessage,
} from "./design/Services";

import Generating from "./Generating";

const Services = () => {
  return (
    <Section id="solutions">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <Heading
            title="End-to-End Digital Solutions."
            text="SHS TechLab delivers enterprise-grade technology services tailored to your business needs"
          />
        </motion.div>

        <div className="relative">
          <motion.div
            className="relative z-1 flex items-center h-[39rem] mb-5 p-8 border border-n-1/10 rounded-3xl overflow-hidden lg:p-20 xl:h-[46rem]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-full pointer-events-none md:w-3/5 xl:w-auto"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <img
                className="w-full h-full object-cover md:object-right"
                width={800}
                alt="Full Stack Development"
                height={730}
                src={service1}
              />
            </motion.div>

            <motion.div
              className="relative z-1 max-w-[17rem] ml-auto"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h4 className="h4 mb-4">Full-Stack Development</h4>
              <p className="body-2 mb-[3rem] text-n-3">
                From concept to deployment, we build scalable applications using modern tech stacks
              </p>
              <motion.ul
                className="body-2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
              >
                {shsServices.map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start py-4 border-t border-n-6"
                    variants={{
                      hidden: { opacity: 0, x: 20 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                    }}
                    whileHover={{ x: 5 }}
                  >
                    <motion.img
                      width={24}
                      height={24}
                      src={check}
                      whileHover={{ scale: 1.3, rotate: 10 }}
                    />
                    <p className="ml-4">{item}</p>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <Generating className="absolute left-4 right-4 bottom-4 border-n-1/10 border lg:left-1/2 lg-right-auto lg:bottom-8 lg:-translate-x-1/2" />
          </motion.div>

          <div className="relative z-1 grid gap-5 lg:grid-cols-2">
            <motion.div
              className="relative min-h-[39rem] border border-n-1/10 rounded-3xl overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={service2}
                  className="h-full w-full object-cover"
                  width={630}
                  height={750}
                  alt="AI Solutions"
                />
              </motion.div>

              <motion.div
                className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-b from-n-8/0 to-n-8/90 lg:p-15"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                <h4 className="h4 mb-4">AI & Automation</h4>
                <p className="body-2 mb-[3rem] text-n-3">
                  Leverage machine learning and AI agents to automate workflows, gain insights, and drive innovation.
                </p>
              </motion.div>

              <PhotoChatMessage />
            </motion.div>

            <motion.div
              className="p-4 bg-n-7 rounded-3xl overflow-hidden lg:min-h-[46rem]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="py-12 px-4 xl:px-8">
                <h4 className="h4 mb-4">SEO & Cloud</h4>
                <p className="body-2 mb-[2rem] text-n-3">
                  Comprehensive SEO strategies combined with robust cloud infrastructure for maximum online impact.
                </p>

                <motion.ul
                  className="flex items-center justify-between"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.1 } },
                  }}
                >
                  {shsServicesIcons.map((item, index) => (
                    <motion.li
                      key={index}
                      className={`rounded-2xl flex items-center justify-center ${
                        index === 2
                          ? "w-[3rem] h-[3rem] p-0.25 bg-conic-gradient md:w-[4.5rem] md:h-[4.5rem]"
                          : "flex w-10 h-10 bg-n-6 md:w-15 md:h-15"
                      }`}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                      }}
                      whileHover={{ scale: 1.2, y: -5 }}
                    >
                      <div
                        className={
                          index === 2
                            ? "flex items-center justify-center w-full h-full bg-n-7 rounded-[1rem]"
                            : ""
                        }
                      >
                        <img src={item} width={24} height={24} alt={item} />
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              <motion.div
                className="relative h-[20rem] bg-n-8 rounded-xl overflow-hidden md:h-[25rem]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={service3}
                  className="w-full h-full object-cover"
                  width={520}
                  height={400}
                  alt="Cloud Infrastructure"
                />

                <VideoChatMessage />
                <VideoBar />
              </motion.div>
            </motion.div>
          </div>

          <Gradient />
        </div>
      </div>
    </Section>
  );
};

export default Services;