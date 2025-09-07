"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination,Autoplay,Navigation } from 'swiper/modules';
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from 'next/image';
import { ExternalLink, Github } from "lucide-react"
import Link from 'next/link';
const projects= [
  {
    id: 1,
    name: "DropOut",
    description:
      "a full-stack, cloud-native file management system allowing authenticated users to create folders, upload and manage PDFs and images, and maintain an organized file structure in the browser.",
    image: "/drop_out.png",
    liveDemo: "https://dropout-teal.vercel.app/",
    github: "https://github.com/mdfarhanrafi/dropout",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Neon", "Clerk","ImageKit"],
  },
  {
    id: 2,
    name: "True_Feedback",
    description:
      "a web application that allows users to collect anonymous feedback through shareable links—ideal for team retrospectives, peer reviews, or public feedback.",
    image: "/true_feedback.png",
    liveDemo: "https://annoymus-feedback.vercel.app/",
    github: "https://github.com/mdfarhanrafi/Annoymus_feedback",
    stack: ["React", "Node.js", "Postgres","NextJs","Prisma", "ShadCn"],
  },
  {
    id: 3,
    name: "Zoom",
    description:
      "a real-time video conferencing platform replicating Zoom’s core features, enabling authenticated users to create or join meetings, share audio/video, and collaborate seamlessly in the browser.",
    image: "/zoom.png",
    liveDemo: "https://zoom-psi-three.vercel.app/",
    github: "https://github.com/mdfarhanrafi/Zoom",
    stack: ["Nextjs", "Express.js", "MongoDb", "Clerk", "ZegoCloud"],
  },
]


const SwiperSlider = () => {
  return (
    <div className='w-full max-w-5xl mx-auto p-4'>
        <Swiper
        direction={'vertical'}
        slidesPerView={1}
        spaceBetween={30}
        mousewheel={true}
        pagination={{
          clickable: true,
        }}
        modules={[Mousewheel, Pagination]}
        className="h-[500px] w-full rounded-lg"
      >
        {projects.map((project) => (
          <SwiperSlide key={project.id}>
            <div className="h-full bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden">
              <div className="h-full flex flex-col lg:flex-row">
                {/* Left side - Project details */}
                <div className="flex-1 p-6 lg:p-8 flex flex-col justify-center">
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-4">{project.name}</h2>

                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
                      Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4">
                    <Link
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </Link>
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-2 py-1 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors"
                    >
                      <Github size={18} />
                      GitHub
                    </Link>
                  </div>
                </div>

                {/* Right side - Project image */}
                <div className="flex-1 hidden lg:block max-w-md">
                  <div className="lg:h-full relative">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={`${project.name} preview`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  )
}

export default SwiperSlider