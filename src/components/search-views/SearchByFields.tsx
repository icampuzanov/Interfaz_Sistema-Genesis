import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface SearchByFieldsProps {
  onBack: () => void;
}

export function SearchByFields({ onBack }: SearchByFieldsProps) {
  const [numeroResolucion, setNumeroResolucion] = useState("");
  const [numeroExpediente, setNumeroExpediente] = useState("");
  const [partesProcesales, setPartesProcesales] = useState("");
  const [showOwlPopup, setShowOwlPopup] = useState(true);

  const handleLimpiar = () => {
    setNumeroResolucion("");
    setNumeroExpediente("");
    setPartesProcesales("");
  };

  // Cerrar el popup automáticamente después de 5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOwlPopup(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <Button 
          variant="ghost" 
          className="mb-6 text-muted-foreground hover:text-[#1e5f3e]"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>

        <div className="relative">
          <Card className="border-t-4 border-t-[#1e5f3e] shadow-lg">
            {/* Botón Limpiar en la esquina superior derecha */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 text-muted-foreground hover:text-[#1e5f3e] hover:bg-[#1e5f3e]/10 z-10"
              onClick={handleLimpiar}
              title="Limpiar campos"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>

            <div className="p-8">
              <div className="text-center mb-8">
                <h2 className="mb-2">CONSULTA DE RESOLUCIONES POR CAMPOS</h2>
                <p className="text-muted-foreground text-sm">
                  Ingrese el criterio de búsqueda en cualquiera de los siguientes campos
                </p>
              </div>

              <div className="space-y-8 max-w-2xl mx-auto">
                {/* N° de Resolución */}
                <div className="space-y-3">
                  <Label htmlFor="numero-resolucion" className="text-base">N° de Resolución:</Label>
                  <div className="flex gap-3">
                    <Input 
                      id="numero-resolucion" 
                      value={numeroResolucion}
                      onChange={(e) => setNumeroResolucion(e.target.value)}
                      placeholder="Ingrese el número de Resolución..."
                      className="bg-input-background flex-1"
                    />
                    <Button 
                      className="bg-[#d4af37] hover:bg-[#b8952f] text-black px-6"
                      size="lg"
                    >
                      Buscar
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Ej: 0005/2025</p>
                </div>

                {/* N° de Expediente */}
                <div className="space-y-3">
                  <Label htmlFor="numero-expediente" className="text-base">N° de Expediente:</Label>
                  <div className="flex gap-3">
                    <Input 
                      id="numero-expediente" 
                      value={numeroExpediente}
                      onChange={(e) => setNumeroExpediente(e.target.value)}
                      placeholder="Ingrese el número de expediente..."
                      className="bg-input-background flex-1"
                    />
                    <Button 
                      className="bg-[#d4af37] hover:bg-[#b8952f] text-black px-6"
                      size="lg"
                    >
                      Buscar
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Ej: LP-1-23-S</p>
                </div>

                {/* Partes Procesales */}
                <div className="space-y-3">
                  <Label htmlFor="partes-procesales" className="text-base">Partes Procesales:</Label>
                  <div className="flex gap-3">
                    <Input 
                      id="partes-procesales" 
                      value={partesProcesales}
                      onChange={(e) => setPartesProcesales(e.target.value)}
                      placeholder="Ingrese el nombre o apellido de una de las partes..."
                      className="bg-input-background flex-1"
                    />
                    <Button 
                      className="bg-[#d4af37] hover:bg-[#b8952f] text-black px-6"
                      size="lg"
                    >
                      Buscar
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Ej: Juan Perez</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Popup del búho */}
          {showOwlPopup && (
            <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 z-50 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e5f3e] p-5 w-64 relative">
                {/* Imagen del búho centrada */}
                <div className="flex justify-center mb-3">
                  <img 
                    src={owlImageLeft} 
                    alt="Búho asistente" 
                    className="w-24 h-24 object-contain"
                  />
                </div>

                {/* Mensaje debajo del búho */}
                <div className="bg-[#1e5f3e]/5 rounded-lg p-3 border-2 border-[#1e5f3e]/20">
                  <p className="text-xs leading-relaxed text-gray-800 text-center">
                    Puedes buscar una resolución utilizando uno de estos tres campos disponibles dependiendo del dato que tú tengas a mano.
                  </p>
                </div>

                {/* Flecha apuntando a la tarjeta */}
                <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-[#1e5f3e]" />
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-r-[7px] border-r-white" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}