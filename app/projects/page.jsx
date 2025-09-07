"use client"
import SwiperSlider from "@/components/Swiper";
import Link from "next/link";
import { motion } from "framer-motion";
import { MdArrowRightAlt } from "react-icons/md";
const Projects = () => {
  return (
    <motion.section
    initial={{ opacity: 0 }}
    animate={{
      opacity: 1,
      transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
    }}
    className="h-screen flex items-center"
  >
    <div className="container mx-auto w-full flex flex-col gap-4">
        <div className="flex flex-col gap-2 lg:flex-row justify-between items-start lg:items-center lg:gap-8">
            <h2 className="h2 max-w-[480px] text-left top-5 lg:mb-0">My Latest <span className="text-accent">
              Work
              </span>
            </h2>
            <button className="btn btn-sm btn-accent flex gap-2">
                <Link href="https://github.com/mdfarhanrafi?tab=repositories">
                  More Projects
                </Link>     
                 <MdArrowRightAlt className="text-2xl"/> 
            </button>

        </div>
            <SwiperSlider/>
     </div>


  </motion.section>
  )
}

export default Projects