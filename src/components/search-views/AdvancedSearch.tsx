import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, Search, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface AdvancedSearchProps {
  onBack: () => void;
}

export function AdvancedSearch({ onBack }: AdvancedSearchProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [allWords, setAllWords] = useState("");
  const [exactPhrase, setExactPhrase] = useState("");
  const [anyWords, setAnyWords] = useState("");
  const [excludeWords, setExcludeWords] = useState("");
  const [showOwlPopup, setShowOwlPopup] = useState(true);

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleLimpiar = () => {
    setAllWords("");
    setExactPhrase("");
    setAnyWords("");
    setExcludeWords("");
    // Aquí se limpiarían todos los filtros también
  };

  // Cerrar el popup automáticamente después de 6 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOwlPopup(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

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
                <h2 className="mb-2">BÚSQUEDA AVANZADA DE RESOLUCIONES</h2>
              </div>

              <div className="space-y-6 max-w-4xl mx-auto">
                <div className="text-center mb-6">
                  <h3 className="text-[#1e5f3e]">Mostrar Resoluciones que contengan:</h3>
                </div>

                {/* Todas estas palabras */}
                <div className="grid grid-cols-[200px_1fr] gap-4 items-start">
                  <Label htmlFor="all-words" className="text-right pt-2">
                    Todas estas palabras:
                  </Label>
                  <div className="space-y-1">
                    <Input 
                      id="all-words" 
                      value={allWords}
                      onChange={(e) => setAllWords(e.target.value)}
                      placeholder="Ingresa las palabras que debe contener..."
                      className="bg-input-background"
                    />
                    <p className="text-xs text-muted-foreground">
                      Ej: homicidio robo violación
                    </p>
                  </div>
                </div>

                {/* Esta palabra o frase exacta */}
                <div className="grid grid-cols-[200px_1fr] gap-4 items-start">
                  <Label htmlFor="exact-phrase" className="text-right pt-2">
                    Esta palabra o frase exacta:
                  </Label>
                  <div className="space-y-1">
                    <Input 
                      id="exact-phrase" 
                      value={exactPhrase}
                      onChange={(e) => setExactPhrase(e.target.value)}
                      placeholder="Ingresa la palabra o frase exacta..."
                      className="bg-input-background"
                    />
                    <p className="text-xs text-muted-foreground">
                      Ej: una next curia
                    </p>
                  </div>
                </div>

                {/* Cualquiera de estas palabras */}
                <div className="grid grid-cols-[200px_1fr] gap-4 items-start">
                  <Label htmlFor="any-words" className="text-right pt-2">
                    Cualquiera de estas palabras:
                  </Label>
                  <div className="space-y-1">
                    <Input 
                      id="any-words" 
                      value={anyWords}
                      onChange={(e) => setAnyWords(e.target.value)}
                      placeholder="Ingresa todas las palabras que desees..."
                      className="bg-input-background"
                    />
                    <p className="text-xs text-muted-foreground">
                      Ej: usucapion decenal quincenal
                    </p>
                  </div>
                </div>

                {/* Ninguna de estas palabras */}
                <div className="grid grid-cols-[200px_1fr] gap-4 items-start">
                  <Label htmlFor="exclude-words" className="text-right pt-2">
                    Ninguna de estas palabras:
                  </Label>
                  <div className="space-y-1">
                    <Input 
                      id="exclude-words" 
                      value={excludeWords}
                      onChange={(e) => setExcludeWords(e.target.value)}
                      placeholder="Ingresa las palabras que no desees que aparezcan..."
                      className="bg-input-background"
                    />
                    <p className="text-xs text-muted-foreground">
                      Ej: beneficios sociales
                    </p>
                  </div>
                </div>

                {/* Botones de acción */}
                {!showFilters && (
                  <div className="flex justify-center pt-4">
                    <Button 
                      className="w-64 bg-[#d4af37] hover:bg-[#b8952f] text-black"
                      size="lg"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Buscar
                    </Button>
                  </div>
                )}

                {/* Botón Mostrar/Ocultar Filtros */}
                <div className="flex justify-end pt-2">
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
                        Mostrar filtros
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

                    {/* Botón Buscar debajo de los filtros */}
                    <div className="flex justify-center pt-6">
                      <Button 
                        className="w-64 bg-[#d4af37] hover:bg-[#b8952f] text-black"
                        size="lg"
                      >
                        <Search className="w-4 h-4 mr-2" />
                        Buscar
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Popup del búho al entrar */}
          {showOwlPopup && (
            <div className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 z-50 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e5f3e] p-5 w-72 relative">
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
                    Lee bien cada campo u opción y utiliza la que mejor te sirva, también puedes añadir filtros para hacer aún más precisa tu búsqueda.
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