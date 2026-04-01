import React, { useState } from "react";
import SkillsCard from "../Components/smallCom/SkillsCard";

function Skills() {
  const [skillsData, setSkillsData] = useState([
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      bgColor: "bg-gradient-to-r from-blue-500 to-indigo-600",
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Next.js", "Express.js"],
      bgColor: "bg-gradient-to-r from-teal-500 to-cyan-600",
    },
    {
      title: "Programming Languages",
      skills: ["Java (DSA)", "Java", "Python"],
      bgColor: "bg-gradient-to-r from-purple-500 to-violet-700",
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB"],
      bgColor: "bg-gradient-to-r from-emerald-500 to-green-600",
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code"],
      bgColor: "bg-gradient-to-r from-yellow-400 to-orange-500",
    },
  ]);

  // Add new skill dynamically
  const addSkill = () => {
    const title = prompt("Enter skill category (e.g. Cloud, Testing):");
    const skills = prompt("Enter skills separated by commas (e.g. AWS, Docker):");
    if (title && skills) {
      setSkillsData([
        ...skillsData,
        {
          title,
          skills: skills.split(",").map((s) => s.trim()),
          bgColor: "bg-gradient-to-r from-gray-700 to-gray-900", // default color
        },
      ]);
    }
  };

  return (
    <>
      <section
        id="skills"
        className="min-h-screen flex flex-col items-center justify-center bg-transparent p-10 mt-10"
      >
        <div className="backdrop-blur-md rounded-3xl shadow-2xl p-12 max-w-6xl flex flex-col items-center justify-center mt-30 mb-30  ">
          <h2 className="text-4xl font-extrabold mb-10 text-blue-400">My Skills</h2>

          <div className="flex flex-wrap justify-center gap-6 max-w-6xl">
            {skillsData.map((skillSet, index) => (
              <SkillsCard
                key={index}
                title={skillSet.title}
                skills={skillSet.skills}
                bgColor={skillSet.bgColor}
              />
            ))}
          </div>

          {/* Add Skill Button */}
          <button
            onClick={addSkill}
            className="mt-8 bg-pink-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-pink-700 transition"
          >
            ➕ Add Skill
          </button>
        </div>
      </section>

      {/* Divider line */}
      <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-blue-500 via-pink-500 to-purple-500 rounded-full"></div>
    </>
  );
}

export default Skills;
