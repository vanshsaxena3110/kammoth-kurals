import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MyApp() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    const moveHandler = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const enterHandler = () => {
      gsap.to(cursor, {
        scale: 1,
        opacity: 1,
        duration: 0.4,
      });
    };

    const leaveHandler = () => {
      gsap.to(cursor, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
      });
    };

    document.addEventListener("mousemove", moveHandler);
    document.addEventListener("mouseenter", enterHandler);
    document.addEventListener("mouseleave", leaveHandler);

    // Cleanup (important in React)
    return () => {
      document.removeEventListener("mousemove", moveHandler);
      document.removeEventListener("mouseenter", enterHandler);
      document.removeEventListener("mouseleave", leaveHandler);
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef}
        id="cursor"
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "black",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          opacity: 0,
          scale: 0,
        }}
        
      />
      
    
    </>
  );
}