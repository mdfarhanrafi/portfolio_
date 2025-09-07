import React from "react";

const journey = [
  {
    Years: "2020-2025",
    degree: "BSC",
    Institution: "International Islamic University Chittagong",
  },
  {
    Years: "2017-2019",
    degree: "HSC",
    Institution: "Govt Hazi Muhamohammad Mohsin College Chittagong",
  },
  {
    Years: "2015-2017",
    degree: "SSC",
    Institution: "Govt Muslim High School",
  },
];

const Journey = () => {
  return (
    <div className="flex flex-col">
      <div className="flex gap-2 items-center mb-2">
        <div className="w-2 h-2 bg-accent rounded-full"></div>
        <p>Education</p>
      </div>
      {journey.map((item, index) => {
        const { Years, degree, Institution } = item;
        return (
          <div className="flex items-center w-full gap-12" key={index}>
            <div className="flex flex-col w-max justify-center items-center">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <div className="w-[1px] h-[180px] bg-white/10"></div>
            </div>

            <div className="max-w-[500px]">
              <p className="mb-6 text-lg text-white/50">{Years}</p>
              <h4 className="h4 mb-2">{degree}</h4>
              <p className="text-lg text-white/50">{Institution}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Journey;
