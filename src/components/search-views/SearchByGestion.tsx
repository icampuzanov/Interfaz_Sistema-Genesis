import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface SearchByGestionProps {
  onBack: () => void;
}

export function SearchByGestion({ onBack }: SearchByGestionProps) {
  const [selectedSala, setSelectedSala] = useState<string>("");
  const [selectedSubSala, setSelectedSubSala] = useState<string>("");
  const [showOwlPopup, setShowOwlPopup] = useState(false);

  // Definir las sub-opciones para las salas que las necesitan
  const subSalasMap: Record<string, { value: string; label: string }[]> = {
    "penal": [
      { value: "penal", label: "Penal" },
      { value: "penal-1", label: "Penal I" },
      { value: "penal-2", label: "Penal II" },
      { value: "penal-liquidadora", label: "Penal Liquidadora" }
    ],
    "sociales": [
      { value: "social", label: "Social" },
      { value: "social-1era", label: "Social 1era" },
      { value: "social-2da", label: "Social 2da" },
      { value: "social-liquidadora", label: "Social Liquidadora" },
      { value: "social-1era-liquidadora", label: "Social 1era Liquidadora" },
      { value: "social-2da-liquidadora", label: "Social 2da Liquidadora" }
    ]
  };

  const handleSalaChange = (value: string) => {
    setSelectedSala(value);
    setSelectedSubSala(""); // Resetear sub-sala cuando cambia la sala principal
    
    // Mostrar el popup si es una sala con sub-opciones
    if (value === "penal" || value === "sociales") {
      setShowOwlPopup(true);
    }
  };

  const handleLimpiar = () => {
    setSelectedSala("");
    setSelectedSubSala("");
    setShowOwlPopup(false);
  };

  // Cerrar el popup automáticamente después de 5 segundos
  useEffect(() => {
    if (showOwlPopup) {
      const timer = setTimeout(() => {
        setShowOwlPopup(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [showOwlPopup]);

  const showSubSalaSelect = selectedSala === "penal" || selectedSala === "sociales";

  // Mensaje del búho según la sala seleccionada
  const getOwlMessage = () => {
    if (selectedSala === "penal") {
      return "La Sala Penal tuvo diferentes tipos de sala en su momento, por favor, seleccione la específica donde desea realizar su búsqueda.";
    } else if (selectedSala === "sociales") {
      return "Las Salas Sociales tuvieron diferentes tipos de sala en su momento, por favor, seleccione la específica donde desea realizar su búsqueda.";
    }
    return "";
  };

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
              className="absolute top-4 right-4 text-muted-foreground hover:text-[#1e5f3e] hover:bg-[#1e5f3e]/10"
              onClick={handleLimpiar}
              title="Limpiar campos"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>

            <div className="p-8">
              <div className="text-center mb-8">
                <h2 className="mb-2">CONSULTA POR GESTIÓN</h2>
                <p className="text-muted-foreground text-sm">
                  Seleccione la sala y gestión para consultar las resoluciones
                </p>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                <div className="space-y-2">
                  <Label htmlFor="sala">Sala</Label>
                  <Select value={selectedSala} onValueChange={handleSalaChange}>
                    <SelectTrigger id="sala" className="bg-input-background">
                      <SelectValue placeholder="Seleccione una sala" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plena">Sala Plena</SelectItem>
                      <SelectItem value="penal">Sala Penal</SelectItem>
                      <SelectItem value="civil">Sala Civil</SelectItem>
                      <SelectItem value="sociales">Salas Sociales</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {showSubSalaSelect && (
                  <div className="space-y-2">
                    <Label htmlFor="sala-especifica">Sala Específica</Label>
                    <Select value={selectedSubSala} onValueChange={setSelectedSubSala}>
                      <SelectTrigger id="sala-especifica" className="bg-input-background">
                        <SelectValue placeholder="Seleccione una sala específica" />
                      </SelectTrigger>
                      <SelectContent>
                        {subSalasMap[selectedSala].map(subSala => (
                          <SelectItem key={subSala.value} value={subSala.value}>{subSala.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="gestion">Gestión</Label>
                  <Select>
                    <SelectTrigger id="gestion" className="bg-input-background">
                      <SelectValue placeholder="Seleccione una gestión" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2022">2022</SelectItem>
                      <SelectItem value="2021">2021</SelectItem>
                      <SelectItem value="2020">2020</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Botón Buscar centrado */}
                <div className="flex justify-center pt-4">
                  <Button 
                    className="w-64 bg-[#1e5f3e] hover:bg-[#164d31] text-white"
                    size="lg"
                  >
                    Buscar
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Popup del búho cuando se muestran las sub-salas */}
          {showSubSalaSelect && showOwlPopup && (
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
                    {getOwlMessage()}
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