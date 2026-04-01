import React, { useState } from "react";

function Certificates() {
  // Initial certificates (pointing to files in public folder)
  const [certificates, setCertificates] = useState([
    {
      id: 1,
      title: "Web Development Certificate",
      file: "/certificate-sigma-7-web-development-68efad107f34ce75a506d742.pdf",
    },
    {
      id: 2,
      title: "Java DSA Certificate",
      file: "/certificate-sigma-70-683b0542b486128d080d455d (2).pdf",
    },
  ]);

  // Add new certificate dynamically
  const addCertificate = () => {
    const title = prompt("Enter certificate title:");
    const file = prompt("Enter certificate file path (e.g. /new-cert.pdf):");
    if (title && file) {
      setCertificates([
        ...certificates,
        { id: certificates.length + 1, title, file },
      ]);
    }
  };

  return (
    <>
    <section
      id="certificates"
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
     <div className="h-100 w-200 backdrop-blur-md rounded-2xl shadow-2xl p-12 max-w-4xl text-center flex flex-col gap-10">
      <h2 className="text-3xl font-bold text-white mb-6">My Certificates</h2>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-6 bg-violet-500 rounded-lg shadow-lg text-center text-white"
          >
            <h3 className="text-xl font-semibold mb-4">{cert.title}</h3>
            <a
              href={cert.file}
              download
              className="bg-pink-700 px-4 py-2 rounded hover:bg-purple-900 transition"
            >
              Download
            </a>
          </div>
        ))}
      </div>

      {/* Add Certificate Button */}
      <button
        onClick={addCertificate}
        className="mt-8 bg-pink-900 text-black font-semibold px-6 py-3 rounded-lg hover:bg-purple-500 transition"
      >
        ➕ Add Certificate
      </button>
      </div>
    </section>
    <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full mb-10px"></div>
    </>
  );
}

export default Certificates;
