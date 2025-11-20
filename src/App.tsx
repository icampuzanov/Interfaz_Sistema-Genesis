import { Search, FileText, Twitter, Instagram, Facebook } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { SearchResolutions } from "./components/SearchResolutions";
import { SearchJurisprudence } from "./components/SearchJurisprudence";
import { OwlTooltip } from "./components/OwlTooltip";
import { useState } from "react";
import genesisLogo from "figma:asset/8dfcb29ca841212200f97611e0b92cde144cb522.png";
import escudoBolivia from "figma:asset/8879d2e9d9fa614c5ba5a6560e121befdcf7297e.png";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "resolutions" | "jurisprudence">("home");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-[#3a3a3a] text-white py-3 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => setCurrentView("home")}
          >
            <div className="bg-white rounded-full p-1.5 border-2 border-[#d4af37]">
              <img 
                src={escudoBolivia} 
                alt="Escudo de Bolivia" 
                className="h-10 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="text-white text-sm">TRIBUNAL SUPREMO DE JUSTICIA</h1>
              <p className="text-white/70 text-xs">ESTADO PLURINACIONAL DE BOLIVIA</p>
            </div>
          </div>
          <nav className="flex gap-6">
            <button 
              onClick={() => setCurrentView("resolutions")}
              className="text-white/90 hover:text-[#d4af37] transition-colors text-sm"
            >
              BUSCADOR DE RESOLUCIONES
            </button>
            <button 
              onClick={() => setCurrentView("jurisprudence")}
              className="text-white/90 hover:text-[#d4af37] transition-colors text-sm"
            >
              BUSCADOR DE JURISPRUDENCIA
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {currentView === "home" && (
          <div className="py-16 px-6">
            <div className="max-w-6xl mx-auto">
              {/* Logo and Description */}
              <div className="text-center mb-12">
                <div className="flex justify-center mb-6">
                  <img 
                    src={genesisLogo} 
                    alt="Génesis - Buscador de Jurisprudencia" 
                    className="h-40 object-contain"
                  />
                </div>
                <div className="max-w-4xl mx-auto">
                  <p className="text-muted-foreground leading-relaxed">
                    La Unidad de Jurisprudencia del Tribunal Supremo de Justicia, ofrece consultas de todos los fallos emitidos por las diferentes Salas y toda la jurisprudencia emanada de este máximo Tribunal de Justicia.
                  </p>
                </div>
              </div>

              {/* Search Cards */}
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Buscador de Resoluciones */}
                <OwlTooltip message="El Buscador de Resoluciones sirve para buscar documentos enteros de cada Resolución, Sentencia o Auto Supremo.">
                  <Card className="relative overflow-hidden border-t-4 border-t-[#1e5f3e] shadow-lg hover:shadow-xl transition-shadow">
                    <div className="p-8">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-[#1e5f3e]/10 rounded-full flex items-center justify-center">
                          <Search className="w-8 h-8 text-[#1e5f3e]" />
                        </div>
                      </div>
                      <h2 className="text-center mb-3">BUSCADOR DE RESOLUCIONES</h2>
                      <p className="text-center text-muted-foreground mb-6 text-sm">
                        Encuentra Autos Supremos, Sentencias y Resoluciones, emitidas por las diferentes Salas del Tribunal Supremo de Justicia.
                      </p>
                      <Button 
                        className="w-full bg-[#1e5f3e] hover:bg-[#164d31] text-white shadow-md"
                        size="lg"
                        onClick={() => setCurrentView("resolutions")}
                      >
                        Acceder
                      </Button>
                    </div>
                  </Card>
                </OwlTooltip>

                {/* Buscador de Jurisprudencia */}
                <OwlTooltip 
                  message="El Buscador de Jurisprudencia sirve para buscar Resoluciones, Sentencias y Autos Supremos que cuentan con una Ficha Jurisprudencial la cual es como un resumen analizado de cada Resolución."
                  position="left"
                >
                  <Card className="relative overflow-hidden border-t-4 border-t-[#1e5f3e] shadow-lg hover:shadow-xl transition-shadow">
                    <div className="p-8">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-[#1e5f3e]/10 rounded-full flex items-center justify-center">
                          <FileText className="w-8 h-8 text-[#1e5f3e]" />
                        </div>
                      </div>
                      <h2 className="text-center mb-3">BUSCADOR DE JURISPRUDENCIA</h2>
                      <p className="text-center text-muted-foreground mb-6 text-sm">
                        Encuentra toda la Jurisprudencia emanada de este máximo Tribunal de Justicia.
                      </p>
                      <Button 
                        className="w-full bg-[#1e5f3e] hover:bg-[#164d31] text-white shadow-md"
                        size="lg"
                        onClick={() => setCurrentView("jurisprudence")}
                      >
                        Acceder
                      </Button>
                    </div>
                  </Card>
                </OwlTooltip>
              </div>
            </div>
          </div>
        )}

        {currentView === "resolutions" && (
          <SearchResolutions onBack={() => setCurrentView("home")} />
        )}

        {currentView === "jurisprudence" && (
          <SearchJurisprudence onBack={() => setCurrentView("home")} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#3a3a3a] text-white py-6 px-6 mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <p className="text-white/70 text-sm">
              © 2025 Tribunal Supremo de Justicia
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1e5f3e] transition-colors flex items-center justify-center"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1e5f3e] transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1e5f3e] transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}