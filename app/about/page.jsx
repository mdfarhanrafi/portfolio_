"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="h-screen flex items-center"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-24 w-full h-[680px]">
          {/* <div className="hidden lg:flex flex-col w-full h-full pt-14 max-w-[430px] relative bg-pink-50/10 ">
            <Image src="/farhan.png" alt="avater" width={320} height={496}
             className="z-20 relative"
            />
          </div> */}
          <ScrollArea className="w-full h-[500px] pt-14">
            <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <p>About me</p>
            </div>

            <h2 className="h2 mb-6">
              <span className="text-accent">Farhan</span> Rafi
            </h2>
            <p className="max-w-[540px] mb-12">
              I specialize in building scalable, user-centric web applications
              using cutting-edge technologies like Next.js, React, and
              TypeScript. My expertise spans the entire development stack—from
              crafting intuitive user interfaces with Tailwind CSS and ShadCN to
              architecting robust backends with Node.js, Express, and FastAPI.
            </p>
              <div className="flex flex-col items-start gap-16">
                    <Journey/>
                    <Skills/>

              </div>

            </div>
          </ScrollArea>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
