"use client";
import Blob from "@/components/Blob";
import { motion } from "framer-motion";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import {MdArrowOutward} from "react-icons/md"
import { Mail,Github,Linkedin } from 'lucide-react';
import Pattern from "@/components/Pattern";
export default function Home() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="flex  items-center h-screen"
    >
      <Pattern/>
      <div className="flex flex-col xl:flex-row items-center justify-between w-full">
        <div className="w-full lg:w-[550px] flex flex-col items-center lg:items-start text-center lg:text-left">
           <h1 className="h1 flex-1 mb-[20px]">Hi! I'm Farhan <br />
           <TypeAnimation sequence={["Full-Stack Developer",2000,"React & Next.js Developer",2000]}
            wrapper="span" speed={40} className="text-accent" repeat={Infinity} cursor={false}
           
           />
            
           
           </h1>


           <p className="max-w-[500px] mb-[20px]">
             I build dynamic web apps,I create seamless user experiences,I develop scalable solutions,I solve complex problems

           </p>
           <button className="btn btn-lg btn-accent mb-5">
            <div className="flex gap-3 items-center">
              <span>Lets Talk.</span>
              <MdArrowOutward className="text-xl"/>
            </div>
           </button>
            {/*Contact Info*/}
            <div className="lg:flex-row lg:items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-3 text-lg">
                <span className="text-accent"><Mail className="text-accent"/></span>
                <span>mdfarhanrafi563@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <span className="text-accent"><Github className="text-accent"/></span>
                <span>mdfarhanrafi</span>
              </div>
              <div className="flex items-center gap-3 text-lg">
                <span className="text-accent"><Linkedin className="text-accent"/></span>
                <span>Md. Farhan Rafi</span>
              </div>
            </div>
        </div>
        <div className="hidden lg:block flex-1 relative z-20">
          <Blob containerStyle="w-[460px] h-[460px]" />
          <Image
            src={"/farhan.png"}
            alt="avatar file"
            width={400}
            height={600}
            quality={100}
            className="absolute -top-5 left-[90px]"
          />
          <div className="w-full h-[164px] absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary via-primary/90 to-primary/40" />
        </div>
      </div>
    </motion.section>
  );
}
