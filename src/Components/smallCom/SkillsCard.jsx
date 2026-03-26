import React from "react";

function SkillsCard({ title, skills }) {
  return (
    <div className="flex flex-col justify-between  bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 backdrop-blur-md rounded-xl shadow-lg p-6 m-4 w-72 min-h-[250px]">
      <h3 className="text-2xl font-bold text-pink-900 mb-4 text-center">{title}</h3>
      <ul className="list-disc list-inside text-pink-100 space-y-2 text-left">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default SkillsCard;
