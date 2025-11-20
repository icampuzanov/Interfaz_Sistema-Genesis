import { useState } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";
import owlImageRight from "figma:asset/20893d509bc88c911e1afe76d9d1ade75644a921.png";

interface OwlTooltipProps {
  children: React.ReactNode;
  message: string;
  position?: "left" | "right";
}

export function OwlTooltip({ children, message, position = "right" }: OwlTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  const handleMouseEnter = () => {
    setIsVisible(true);
  };

  const handleMouseLeave = () => {
    setIsVisible(false);
  };

  // Usar el búho correcto según la posición
  const owlImage = position === "left" ? owlImageRight : owlImageLeft;

  // Clases de posicionamiento según la posición
  const positionClasses = position === "left" 
    ? "absolute top-1/2 right-full mr-6 -translate-y-1/2 z-50 animate-in fade-in slide-in-from-right-2 duration-300"
    : "absolute top-1/2 left-full ml-6 -translate-y-1/2 z-50 animate-in fade-in slide-in-from-left-2 duration-300";

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      
      {/* Popup del búho */}
      {isVisible && (
        <div className={positionClasses}>
          <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e5f3e] p-6 w-80 relative">
            {/* Imagen del búho centrada */}
            <div className="flex justify-center mb-4">
              <img 
                src={owlImage} 
                alt="Búho asistente" 
                className="w-32 h-32 object-contain"
              />
            </div>

            {/* Mensaje debajo del búho */}
            <div className="bg-[#1e5f3e]/5 rounded-lg p-4 border-2 border-[#1e5f3e]/20">
              <p className="text-sm leading-relaxed text-gray-800 text-center">
                {message}
              </p>
            </div>

            {/* Flecha apuntando a la tarjeta */}
            {position === "right" ? (
              <>
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-[#1e5f3e]" />
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-r-[7px] border-r-white" />
              </>
            ) : (
              <>
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-8 border-l-[#1e5f3e]" />
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[7px] border-l-white" />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
