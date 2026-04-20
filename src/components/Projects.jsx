import React from "react";
import View from "./View";
const ProjectCard = ({ title, image, overlayDefault = "opacity-0" }) => {
  return (
    <div className="w-full lg:w-1/2 flex flex-col">
      <div className="relative group h-[45vh] sm:h-[55vh] lg:h-[62vh] bg-black rounded overflow-hidden">
        
        {/* Corner dots */}
        <div className="relative h-full flex flex-col justify-between">
          <div className="flex justify-between">
            <img className="ml-4 mt-4 h-2 w-2" src="https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/689af5ca9e8c80ce95a0bd81_dot.avif" />
            <img className="mr-4 mt-4 h-2 w-2" src="https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/689af5ca9e8c80ce95a0bd81_dot.avif" />
          </div>
          <div className="flex justify-between">
            <img className="ml-4 mb-4 h-2 w-2" src="https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/689af5ca9e8c80ce95a0bd81_dot.avif" />
            <img className="mr-4 mb-4 h-2 w-2" src="https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/689af5ca9e8c80ce95a0bd81_dot.avif" />
          </div>
        </div>

        {/* Overlay + Image */}
        <div
          className={`absolute inset-0 bg-yellow-600 ${overlayDefault} group-hover:opacity-80 transition-all duration-500`}
        >
          <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-90 group-hover:sepia"
          />
        </div>
      </div>

      {/* Title */}
      <div className="mt-9 flex flex-col sm:flex-row sm:justify-between gap-3">
        <h4 className="text-2xl sm:text-3xl font-bold tracking-wide text-black">
          {title}
        </h4>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="h-auto w-full p-3 bg-[#f5f5ea]">
      
      {/* Row 1 */}
      <div className="mb-10 px-5 flex flex-col lg:flex-row gap-6">
        <ProjectCard
          title="Girl with the Pearl Earing"
          image="https://cdn.prod.website-files.com/6881fafa34e37145092525b4/68a92151af03744c150497d2_689018689b2a5c926c179068_GirlwithPearlFinishedPhotosDSCF4282.avif"  overlayDefault="70"
        />

        <ProjectCard
          title="Live Nation : Magic City"
          image="https://cdn.prod.website-files.com/6881fafa34e37145092525b4/68a92151af03744c150497d6_68846b56c0101f3e615d65bd_CleanShot%25202024-11-09%2520at%252015.00.44-2.avif
"
          overlayDefault="opacity-70"
        />
      </div>

      {/* Row 2 */}
      <div className="mb-10 px-5 flex flex-col lg:flex-row gap-6">
        <ProjectCard
          title="Painting on the wall"
          image="https://cdn.prod.website-files.com/6881fafa34e37145092525b4/68846aef020163d8a1e39d30_IMG_4225.avif"
          overlayDefault="70"
        />

        <ProjectCard
          title="Tremendouse beauty of Capturing"
          image="https://cdn.prod.website-files.com/6881fafa34e37145092525b4/688479554933c2b4d5d8a363_TheCove2%201.avif
          " overlayDefault="70"
        />
      </div>
      <View/>
    </div>
  );
};

export default Projects;