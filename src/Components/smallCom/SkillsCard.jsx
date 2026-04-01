import React from "react";

function SkillsCard({ title, skills, bgColor }) {
  return (
    <div
      className={`flex flex-col justify-between ${bgColor} 
      backdrop-blur-md rounded-xl shadow-lg p-6 m-4 w-72 min-h-[250px]`}
    >
      <h3 className="text-2xl font-bold text-white mb-4 text-center">
        {title}
      </h3>
      <ul className="list-disc list-inside text-gray-200 space-y-2 text-left">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default SkillsCard;
