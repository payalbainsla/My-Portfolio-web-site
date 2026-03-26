import React from "react";
import SkillsCard from "../Components/smallCom/SkillsCard";

function Skills() {
  return (
   <>
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center bg-transparent p-10 mt-10"
    >
      <div className="backdrop-blur-md rounded-3xl shadow-2xl p-12 max-w-6xl flex flex-col items-center justify-center">

        <h2 className="text-4xl font-extrabold mb-10 text-purple-700">My Skills</h2>

      <div className="flex flex-wrap justify-center gap-6 max-w-6xl">
        <SkillsCard
          title="Frontend Development"
          skills={["HTML", "CSS", "JavaScript", "React"]}
        />
        <SkillsCard
          title="Backend Development"
          skills={["Node.js", "Next.js", "Express.js"]}
        />
        <SkillsCard
          title="Programming Languages"
          skills={["Java (DSA)", "Java", "Python"]}
        />
        <SkillsCard
          title="Databases"
          skills={["MySQL", "MongoDB"]}
        />
        <SkillsCard
          title="Tools"
          skills={["Git", "GitHub", "VS Code"]}
        />
      </div>
      </div>
    </section>
     {/* Divider line */}
    <div className="h-1 w-3/4 mx-auto mt-12 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"></div>
   </>
  );
}

export default Skills;
