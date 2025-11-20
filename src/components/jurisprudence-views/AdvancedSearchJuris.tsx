import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { ArrowLeft, Filter, Search, Info, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useState, useEffect } from "react";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface AdvancedSearchJurisProps {
  onBack: () => void;
}

export function AdvancedSearchJuris({ onBack }: AdvancedSearchJurisProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [allWords, setAllWords] = useState("");
  const [exactPhrase, setExactPhrase] = useState("");
  const [anyWords, setAnyWords] = useState("");
  const [noneWords, setNoneWords] = useState("");
  const [searchFields, setSearchFields] = useState({
    contenido: false,
    maxima: false,
    sintesis: false,
    ratio: false,
    precedente: false,
    doctrina: false
  });
  const [showInitialOwl, setShowInitialOwl] = useState(false);
  const [showFiltersOwl, setShowFiltersOwl] = useState(false);
  const [hasShownFiltersOwl, setHasShownFiltersOwl] = useState(false);

  // Mostrar el búho inicial al cargar el componente
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInitialOwl(true);
    }, 800);

    // Auto-cerrar el popup después de 5 segundos
    const autoCloseTimer = setTimeout(() => {
      setShowInitialOwl(false);
    }, 6000);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(autoCloseTimer);
    };
  }, []);

  const handleFieldChange = (field: keyof typeof searchFields) => {
    setSearchFields(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handleToggleFilters = () => {
    const newShowFilters = !showFilters;
    setShowFilters(newShowFilters);
    
    // Mostrar popup del búho cuando se abren los filtros por primera vez
    if (newShowFilters && !hasShownFiltersOwl) {
      setShowFiltersOwl(true);
      setHasShownFiltersOwl(true);
      
      // Auto-cerrar después de 4 segundos
      setTimeout(() => {
        setShowFiltersOwl(false);
      }, 4500);
    }
  };

  const handleLimpiar = () => {
    setAllWords("");
    setExactPhrase("");
    setAnyWords("");
    setNoneWords("");
    setSearchFields({
      contenido: false,
      maxima: false,
      sintesis: false,
      ratio: false,
      precedente: false,
      doctrina: false
    });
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
              className="absolute top-4 right-4 text-muted-foreground hover:text-[#1e5f3e] hover:bg-[#1e5f3e]/10 z-10"
              onClick={handleLimpiar}
              title="Limpiar campos"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Filter className="w-8 h-8 text-[#eab308]" />
                  </div>
                </div>
                <h2 className="mb-2">BÚSQUEDA AVANZADA</h2>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                {/* Título principal */}
                <div className="border-b-2 border-[#1e5f3e]/20 pb-3">
                  <h3 className="text-center text-[#1e5f3e]">Mostrar Resoluciones que contengan:</h3>
                </div>

                {/* Campo: Todas estas palabras */}
                <div className="space-y-2">
                  <Label htmlFor="all-words" className="flex items-center gap-2">
                    <span>Todas estas palabras:</span>
                  </Label>
                  <Input 
                    id="all-words" 
                    className="bg-input-background"
                    placeholder="Ingresa las palabras a buscar..."
                    value={allWords}
                    onChange={(e) => setAllWords(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground italic text-right">
                    Ej: homicidio robo violación
                  </p>
                </div>

                {/* Campo: Esta palabra o frase exacta */}
                <div className="space-y-2">
                  <Label htmlFor="exact-phrase">Esta palabra o frase exacta:</Label>
                  <Input 
                    id="exact-phrase" 
                    className="bg-input-background"
                    placeholder="Ingresa la palabra o frase exacta..."
                    value={exactPhrase}
                    onChange={(e) => setExactPhrase(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground italic text-right">
                    Ej: iura novit curia
                  </p>
                </div>

                {/* Campo: Cualquiera de estas palabras */}
                <div className="space-y-2">
                  <Label htmlFor="any-words">Cualquiera de estas palabras:</Label>
                  <Input 
                    id="any-words" 
                    className="bg-input-background"
                    placeholder="Ingresa todas las palabras que desees..."
                    value={anyWords}
                    onChange={(e) => setAnyWords(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground italic text-right">
                    Ej: usucapión decenal OR usucapión quincenal
                  </p>
                </div>

                {/* Campo: Ninguna de estas palabras */}
                <div className="space-y-2">
                  <Label htmlFor="none-words">Ninguna de estas palabras:</Label>
                  <Input 
                    id="none-words" 
                    className="bg-input-background"
                    placeholder="Ingresa las palabras que no deseas que aparezcan..."
                    value={noneWords}
                    onChange={(e) => setNoneWords(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground italic text-right">
                    Ej: beneficios sociales
                  </p>
                </div>

                {/* Campos de búsqueda */}
                <div className="border border-[#1e5f3e]/30 rounded-lg p-5 bg-[#1e5f3e]/5">
                  <div className="flex items-center gap-2 mb-4">
                    <Info className="w-5 h-5 text-[#1e5f3e]" />
                    <h3 className="text-[#1e5f3e]">¿En qué campos desea buscar?</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4">
                    Seleccione los campos de la Ficha Jurisprudencial donde desea buscar las palabras ingresadas
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                      <Checkbox 
                        id="field-maxima-adv" 
                        checked={searchFields.maxima}
                        onCheckedChange={() => handleFieldChange('maxima')}
                      />
                      <label
                        htmlFor="field-maxima-adv"
                        className="text-sm cursor-pointer flex-1"
                      >
                        Máxima
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                      <Checkbox 
                        id="field-sintesis-adv" 
                        checked={searchFields.sintesis}
                        onCheckedChange={() => handleFieldChange('sintesis')}
                      />
                      <label
                        htmlFor="field-sintesis-adv"
                        className="text-sm cursor-pointer flex-1"
                      >
                        Síntesis
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                      <Checkbox 
                        id="field-ratio-adv" 
                        checked={searchFields.ratio}
                        onCheckedChange={() => handleFieldChange('ratio')}
                      />
                      <label
                        htmlFor="field-ratio-adv"
                        className="text-sm cursor-pointer flex-1"
                      >
                        Ratio Decidendi
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                      <Checkbox 
                        id="field-precedente-adv" 
                        checked={searchFields.precedente}
                        onCheckedChange={() => handleFieldChange('precedente')}
                      />
                      <label
                        htmlFor="field-precedente-adv"
                        className="text-sm cursor-pointer flex-1"
                      >
                        Precedente
                      </label>
                    </div>

                    <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                      <Checkbox 
                        id="field-doctrina-adv" 
                        checked={searchFields.doctrina}
                        onCheckedChange={() => handleFieldChange('doctrina')}
                      />
                      <label
                        htmlFor="field-doctrina-adv"
                        className="text-sm cursor-pointer flex-1"
                      >
                        Doctrina Aplicable
                      </label>
                    </div>

                    <TooltipProvider>
                      <Tooltip delayDuration={300}>
                        <TooltipTrigger asChild>
                          <div className="flex items-center space-x-2 bg-white rounded-md p-3 border border-gray-200">
                            <Checkbox 
                              id="field-contenido-adv" 
                              checked={searchFields.contenido}
                              onCheckedChange={() => handleFieldChange('contenido')}
                            />
                            <label
                              htmlFor="field-contenido-adv"
                              className="text-sm cursor-pointer flex-1"
                            >
                              Contenido de la Resolución
                            </label>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs bg-[#1e5f3e] text-white border-[#1e5f3e]">
                          <p className="text-sm">Este campo se refiere a que la búsqueda se hará en el texto de la resolución entera además de la Ficha Jurisprudencial</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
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
                        <Label htmlFor="sala-juris-adv">Sala:</Label>
                        <Select>
                          <SelectTrigger id="sala-juris-adv" className="bg-input-background">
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
                        <Label htmlFor="gestion-juris-adv">Gestión:</Label>
                        <Select>
                          <SelectTrigger id="gestion-juris-adv" className="bg-input-background">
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

                      {/* Tipo de Jurisprudencia */}
                      <div className="space-y-2">
                        <Label htmlFor="tipo-juris-adv">Tipo de Jurisprudencia:</Label>
                        <Select>
                          <SelectTrigger id="tipo-juris-adv" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                            <SelectItem value="precedente">Precedente</SelectItem>
                            <SelectItem value="doctrina">Doctrina Legal</SelectItem>
                            <SelectItem value="maxima">Máxima</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Forma de Resolución */}
                      <div className="space-y-2">
                        <Label htmlFor="resolucion-juris-adv">Forma de Resolución:</Label>
                        <Select>
                          <SelectTrigger id="resolucion-juris-adv" className="bg-input-background">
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
                        <Label htmlFor="materia-juris-adv">Materia:</Label>
                        <Select>
                          <SelectTrigger id="materia-juris-adv" className="bg-input-background">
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
                        <Label htmlFor="tipo-proceso-juris-adv">Tipo de Proceso:</Label>
                        <Select>
                          <SelectTrigger id="tipo-proceso-juris-adv" className="bg-input-background">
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
                        <Label htmlFor="magistrado-juris-adv">Magistrado:</Label>
                        <Select>
                          <SelectTrigger id="magistrado-juris-adv" className="bg-input-background">
                            <SelectValue placeholder="Todos" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="todos">Todos</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Departamento */}
                      <div className="space-y-2">
                        <Label htmlFor="departamento-juris-adv">Departamento:</Label>
                        <Select>
                          <SelectTrigger id="departamento-juris-adv" className="bg-input-background">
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

                <div className="flex gap-4 pt-4">
                  <Button 
                    className="flex-1 bg-[#1e5f3e] hover:bg-[#164d31] text-white"
                    size="lg"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Buscar
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Popup del búho inicial */}
      {showInitialOwl && (
        <div className="fixed top-1/3 right-32 z-50 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e5f3e] p-6 w-96 relative">
            {/* Imagen del búho centrada */}
            <div className="flex justify-center mb-4">
              <img 
                src={owlImageLeft} 
                alt="Búho asistente" 
                className="w-32 h-32 object-contain"
              />
            </div>

            {/* Mensaje debajo del búho */}
            <div className="bg-[#1e5f3e]/5 rounded-lg p-4 border-2 border-[#1e5f3e]/20">
              <p className="text-sm leading-relaxed text-gray-800 text-center">
                Utiliza los campos de búsqueda avanzada para combinar múltiples criterios y obtener resultados más precisos
              </p>
            </div>

            {/* Botón para cerrar */}
            <button
              onClick={() => setShowInitialOwl(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Flecha apuntando hacia la izquierda */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-[#1e5f3e]" />
            <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-r-[7px] border-r-white" />
          </div>
        </div>
      )}

      {/* Popup del búho de filtros */}
      {showFiltersOwl && (
        <div className="fixed bottom-32 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#1e5f3e] p-6 w-[28rem] relative">
            {/* Imagen del búho centrada */}
            <div className="flex justify-center mb-4">
              <img 
                src={owlImageLeft} 
                alt="Búho asistente" 
                className="w-36 h-36 object-contain"
              />
            </div>

            {/* Mensaje debajo del búho */}
            <div className="bg-[#1e5f3e]/5 rounded-lg p-5 border-2 border-[#1e5f3e]/20">
              <p className="text-base leading-relaxed text-gray-800 text-center">
                Puedes mejorar aún más la precisión de tu búsqueda añadiendo filtros extras
              </p>
            </div>

            {/* Botón para cerrar */}
            <button
              onClick={() => setShowFiltersOwl(false)}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Flecha apuntando hacia abajo */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-[#1e5f3e]" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-t-[7px] border-t-white" />
          </div>
        </div>
      )}
    </div>
  );
}