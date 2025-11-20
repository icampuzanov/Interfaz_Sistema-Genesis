import { Calendar, FileText, Search, Filter, Globe, ArrowLeft } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { SearchByGestion } from "./search-views/SearchByGestion";
import { SearchByFields } from "./search-views/SearchByFields";
import { SimpleSearch } from "./search-views/SimpleSearch";
import { AdvancedSearch } from "./search-views/AdvancedSearch";
import { GoogleSearch } from "./search-views/GoogleSearch";
import owlImageLeft from "figma:asset/bf27e9644599afb1c762f75f79d18bb1f2097429.png";

interface SearchResolutionsProps {
  onBack?: () => void;
}

export function SearchResolutions({ onBack }: SearchResolutionsProps) {
  const [activeSearch, setActiveSearch] = useState<string | null>(null);
  const [showOwlPopup, setShowOwlPopup] = useState(true);

  // Cerrar el popup automáticamente después de 7 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOwlPopup(false);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  if (activeSearch === "gestion") {
    return <SearchByGestion onBack={() => setActiveSearch(null)} />;
  }

  if (activeSearch === "fields") {
    return <SearchByFields onBack={() => setActiveSearch(null)} />;
  }

  if (activeSearch === "simple") {
    return <SimpleSearch onBack={() => setActiveSearch(null)} />;
  }

  if (activeSearch === "advanced") {
    return <AdvancedSearch onBack={() => setActiveSearch(null)} />;
  }

  if (activeSearch === "google") {
    return <GoogleSearch onBack={() => setActiveSearch(null)} />;
  }

  return (
    <div className="py-8 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        {onBack && (
          <Button 
            variant="ghost" 
            className="mb-4 text-muted-foreground hover:text-[#1e5f3e]"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Button>
        )}

        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-1 bg-[#1e5f3e] mx-auto mb-4 rounded-full"></div>
          <h1 className="text-[#2c2c2c] mb-2">
            BUSCADOR DE AUTOS SUPREMOS, SENTENCIAS Y RESOLUCIONES
          </h1>
          <div className="w-20 h-1 bg-[#1e5f3e] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Search Options Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          <Card 
            className="border-t-4 border-t-[#1e5f3e] shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setActiveSearch("gestion")}
          >
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-purple-100">
                <Calendar className="w-8 h-8 text-[#8b5cf6]" />
              </div>
              <h3 className="mb-2">Consulta por Gestión</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permite consultar Autos Supremos, Sentencias y Resoluciones por sala y gestión.
              </p>
            </div>
          </Card>

          <Card 
            className="border-t-4 border-t-[#1e5f3e] shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setActiveSearch("fields")}
          >
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-green-100">
                <FileText className="w-8 h-8 text-[#1e5f3e]" />
              </div>
              <h3 className="mb-2">Consulta por Campos</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permite consultar Autos Supremos, Sentencias y Resoluciones por campos específicos.
              </p>
            </div>
          </Card>

          <Card 
            className="border-t-4 border-t-[#1e5f3e] shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setActiveSearch("simple")}
          >
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-red-100">
                <Search className="w-8 h-8 text-[#ef4444]" />
              </div>
              <h3 className="mb-2">Búsqueda Simple</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permite buscar Autos Supremos, Sentencias y Resoluciones en un solo campo de búsqueda.
              </p>
            </div>
          </Card>

          <Card 
            className="border-t-4 border-t-[#1e5f3e] shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setActiveSearch("advanced")}
          >
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-amber-100">
                <Filter className="w-8 h-8 text-[#f59e0b]" />
              </div>
              <h3 className="mb-2">Búsqueda Avanzada</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permite buscar Autos Supremos, Sentencias y Resoluciones a través de múltiples campos de búsqueda.
              </p>
            </div>
          </Card>

          <Card 
            className="border-t-4 border-t-[#1e5f3e] shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
            onClick={() => setActiveSearch("google")}
          >
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-transform group-hover:scale-110 bg-blue-100">
                <Globe className="w-8 h-8 text-[#3b82f6]" />
              </div>
              <h3 className="mb-2">Búsqueda Asistida por Google</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Permite buscar Autos Supremos, Sentencias y Resoluciones utilizando el buscador de Google.
              </p>
            </div>
          </Card>

          {/* Owl Popup - 6ta posición del grid */}
          {showOwlPopup && (
            <div className="border-4 border-[#1e5f3e] bg-white rounded-lg shadow-2xl p-3 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-500 scale-90">
              <div className="flex justify-center mb-2">
                <img 
                  src={owlImageLeft} 
                  alt="Búho asistente" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              
              <div className="bg-[#1e5f3e]/5 rounded-lg p-2 border-2 border-[#1e5f3e]/20">
                <p className="text-sm leading-relaxed text-gray-800 text-center">
                  Puedes utilizar cualquiera de estas opciones para realizar tu búsqueda, selecciona la que te parezca más cómoda. En todas están los mismos documentos y archivos.
                </p>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="mt-2 text-[#1e5f3e] hover:text-[#164d31] hover:bg-[#1e5f3e]/10 h-7 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowOwlPopup(false);
                }}
              >
                Cerrar
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}