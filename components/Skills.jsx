import { RiNextjsFill, RiReactjsFill } from "react-icons/ri";
import { FaFigma } from "react-icons/fa";
import { SiFastapi } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { RiNodejsFill } from "react-icons/ri";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
const skills = [
  {
    icon: <RiReactjsFill />,
    name: "ReactJS",
  },
  {
    icon: <RiNextjsFill />,
    name: "NextJS",
  },
  {
    icon: <SiExpress />,
    name: "ExpressJS",
  },
  {
    icon: <RiNodejsFill />,
    name: "NodeJS",
  },
  {
    icon: <SiFastapi />,
    name: "FastApi",
  },
  {
    icon: <FaFigma />,
    name: "Figma",
  },
  {
    icon: <RiTailwindCssFill />,
    name: "TailwindCss",
  },
];

const Skills = () => {
  return (
    <div>
      <div className="flex gap-2 items-center mb-2">
        <div className="w-2 h-2 bg-accent rounded-full"></div>
        <p>Skills</p>
      </div>
      <div className="flex flex-wrap gap-6 max-w-sm lg:max-w-none items-center justify-between ">
        {skills.map((item, index) => {
          return (
            <Tooltip key={index}>
              <TooltipTrigger className="w-16 h-16 rounded-full flex items-center justify-center bg-tertiary/70 group">
                <div className="text-3xl group-hover:text-accent transition-all duration-300">
                  {item.icon}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-lg">{item.name}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
