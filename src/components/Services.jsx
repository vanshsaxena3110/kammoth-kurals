import React, { useState } from "react";

const Services = () => {
  const [hovered, setHovered] = useState(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const services = [
    {
      id: 1,
      title: "MURALS",
      img: "https://cdn.prod.website-files.com/6881fafa34e37145092525b4/68847944bf4b436c842da242_IMG_2674%201.avif",
    },
    {
      id: 2,
      title: "KUBAS",
      img: "https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/68a3dd192f1ff3ba63f1ad50_cocacolaamphitheater-1%206.avif",
    },
    {
      id: 3,
      title: "SPACE",
      img: "https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/689c2655200bb7ad08f7060f_CleanShot%202024-11-09%20at%2015.00.44.avif",
    },
  ];

  return (
    <div
      className="relative h-auto w-full bg-[#005bbd]"
      onMouseMove={(e) =>
        setPosition({ x: e.clientX, y: e.clientY })
      }
    >
      {/* Floating Image */}
      {hovered && (
        <img
          src={hovered}
          alt=""
          className="pointer-events-none fixed z-50 h-[200px] w-[260px] object-cover rounded-lg shadow-2xl transition-transform duration-200"
          style={{
            top: position.y + 20,
            left: position.x + 20,
          }}
        />
      )}

      <div className="w-full px-4 sm:px-7 py-10">
        
        {/* Top Section */}
        <div className="relative h-auto w-full flex flex-col lg:flex-row px-2 sm:px-10 gap-8">
          <div>
            <h1 className="text-2xl sm:text-4xl uppercase mb-2">10+ Years</h1>
            <p className="text-sm sm:text-base">
              of turning client's <br /> walls into landmarks
            </p>
          </div>

          <div className="flex-1 flex justify-center">
            <p className="text-xl sm:text-3xl lg:text-4xl text-center max-w-xl">
              Here's how we help you transform <br />
              empty walls into local landmarks <br />
              and lasting brand impression
            </p>
          </div>
        </div>

        {/* Services List */}
        {services.map((item, index) => (
          <div
            key={item.id}
            onMouseEnter={() => setHovered(item.img)}
            onMouseLeave={() => setHovered(null)}
            className="h-auto lg:h-[27vh] mt-8 border-t-4 border-b-4 w-full flex flex-col sm:flex-row items-center justify-between gap-4 py-6 cursor-pointer"
          >
            <h1 className="text-[18vw] sm:text-[12vw]">
              {`0${index + 1}`}
            </h1>

            <h2 className="text-[18vw] sm:text-[12vw] uppercase">
              {item.title}
            </h2>

            {/* Static image (optional, can remove) */}
            <div className="h-[20vh] w-full sm:w-[30vw] lg:w-[15vw] bg-black rounded overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={item.img}
                alt=""
              />
            </div>
          </div>
        ))}

        {/* Bottom */}
        <div className="h-auto sm:h-[15vh] w-full flex justify-center items-center mt-10 flex-col">
          <h3 className="text-4xl sm:text-7xl">- - -</h3>
          <h2 className="text-3xl sm:text-5xl uppercase text-center">
            Learn about our services ➡️
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Services;