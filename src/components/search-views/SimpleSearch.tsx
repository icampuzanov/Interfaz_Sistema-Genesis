import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Search, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface SimpleSearchProps {
  onBack: () => void;
}

export function SimpleSearch({ onBack }: SimpleSearchProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showFirstOwlPopup, setShowFirstOwlPopup] = useState(false);
  const [showSecondOwlPopup, setShowSecondOwlPopup] = useState(false);

  const handleToggleFilters = () => {
    const newShowFilters = !showFilters;
    setShowFilters(newShowFilters);
    
    // Mostrar primer popup cuando se muestran los filtros
    if (newShowFilters) {
      setShowFirstOwlPopup(true);
    }
  };

  const handleLimpiar = () => {
    setSearchText("");
    // Aquí se limpiarían todos los filtros también
  };

  // Primer popup: se cierra después de 4 segundos y muestra el segundo
  useEffect(() => {
    if (showFirstOwlPopup) {
      const timer = setTimeout(() => {
        setShowFirstOwlPopup(false);
        setShowSecondOwlPopup(true);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [showFirstOwlPopup]);

  // Segundo popup: se cierra después de 5 segundos
  useEffect(() => {
    if (showSecondOwlPopup) {
      const timer = setTimeout(() => {
        setShowSecondOwlPopup(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [showSecondOwlPopup]);

  const owlMessage = showFirstOwlPopup 
    ? "Puedes utilizar estos filtros para hacer tu búsqueda más precisa."
    : "Puedes seleccionar o llenar uno o varios filtros a la vez, depende de los datos que tengas disponibles o quieras utilizar en tu búsqueda.";

  return (
    <div className="py-12 px-6">
      <div className="max-w-5xl mx-auto">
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
                <h2 className="mb-2">BÚSQUEDA SIMPLE DE RESOLUCIONES</h2>
                <p className="text-muted-foreground text-sm">
                  Ingrese las palabras o frases que desea buscar
                </p>
              </div>

              <div className="space-y-6 max-w-3xl mx-auto">
                {/* Campo de búsqueda principal */}
                <div className="space-y-2">
                  <Label htmlFor="search-simple">Texto a buscar:</Label>
                  <Input 
                    id="search-simple" 
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Ingrese palabras o frases..."
                    className="bg-input-background"
                  />
                  <p className="text-xs text-muted-foreground">
                    Ej: educación descanso
                  </p>
                </div>

                {/* Botón Mostrar/Ocultar Filtros */}
                <div className="flex justify-end">
                  <Button
                    variant="link"
                    className="text-[#1e5f3e] hover:text-[#164d31]"
                    onClick={handleToggleFilters}
                  >
                    {showFilters ? (
                      <>
                        <ChevronUp className="w-4 h-4 mr-2" />
                        Ocultar filtros
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4 mr-2" />
                        Mostrar Filtros
                      </>
                    )}
                  </Button>
                </div>

                {/* Filtros adicionales */}
                {showFilters && (
                  <div className="border-t pt-6">
                    <h3 className="text-center mb-4">Filtrar los resultados por:</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Sala */}
                      <div className="space-y-2">
                        <Label htmlFor="sala">Sala:</Label>
                        <Select>
                          <SelectTrigger id="sala" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="plena">Sala Plena</SelectItem>
                            <SelectItem value="penal">Sala Penal</SelectItem>
                            <SelectItem value="civil">Sala Civil</SelectItem>
                            <SelectItem value="sociales">Salas Sociales</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Gestión */}
                      <div className="space-y-2">
                        <Label htmlFor="gestion">Gestión:</Label>
                        <Select>
                          <SelectTrigger id="gestion" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="2025">2025</SelectItem>
                            <SelectItem value="2024">2024</SelectItem>
                            <SelectItem value="2023">2023</SelectItem>
                            <SelectItem value="2022">2022</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Tipo Resolución */}
                      <div className="space-y-2">
                        <Label htmlFor="tipo-resolucion">Tipo Resolución:</Label>
                        <Select>
                          <SelectTrigger id="tipo-resolucion" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="auto">Auto Supremo</SelectItem>
                            <SelectItem value="sentencia">Sentencia</SelectItem>
                            <SelectItem value="resolucion">Resolución</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Forma Resolución */}
                      <div className="space-y-2">
                        <Label htmlFor="forma-resolucion">Forma Resolución:</Label>
                        <Select>
                          <SelectTrigger id="forma-resolucion" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="fisica">Física</SelectItem>
                            <SelectItem value="digital">Digital</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Materia */}
                      <div className="space-y-2">
                        <Label htmlFor="materia">Materia:</Label>
                        <Select>
                          <SelectTrigger id="materia" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="civil">Civil</SelectItem>
                            <SelectItem value="penal">Penal</SelectItem>
                            <SelectItem value="laboral">Laboral</SelectItem>
                            <SelectItem value="administrativa">Administrativa</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Tipo de Proceso */}
                      <div className="space-y-2">
                        <Label htmlFor="tipo-proceso">Tipo de Proceso:</Label>
                        <Select>
                          <SelectTrigger id="tipo-proceso" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="ordinario">Ordinario</SelectItem>
                            <SelectItem value="ejecutivo">Ejecutivo</SelectItem>
                            <SelectItem value="especial">Especial</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Magistrado */}
                      <div className="space-y-2">
                        <Label htmlFor="magistrado">Magistrado:</Label>
                        <Select>
                          <SelectTrigger id="magistrado" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Departamento */}
                      <div className="space-y-2">
                        <Label htmlFor="departamento">Departamento:</Label>
                        <Select>
                          <SelectTrigger id="departamento" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="lapaz">La Paz</SelectItem>
                            <SelectItem value="santacruz">Santa Cruz</SelectItem>
                            <SelectItem value="cochabamba">Cochabamba</SelectItem>
                            <SelectItem value="oruro">Oruro</SelectItem>
                            <SelectItem value="potosi">Potosí</SelectItem>
                            <SelectItem value="tarija">Tarija</SelectItem>
                            <SelectItem value="chuquisaca">Chuquisaca</SelectItem>
                            <SelectItem value="beni">Beni</SelectItem>
                            <SelectItem value="pando">Pando</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Botón Buscar centrado */}
                <div className="flex justify-center pt-4">
                  <Button 
                    className="w-64 bg-[#d4af37] hover:bg-[#b8952f] text-black"
                    size="lg"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Buscar
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Popup del búho */}
          {(showFirstOwlPopup || showSecondOwlPopup) && (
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
                    {owlMessage}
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