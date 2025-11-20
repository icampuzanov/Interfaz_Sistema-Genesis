import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { ArrowLeft, Globe, ExternalLink } from "lucide-react";

interface GoogleSearchProps {
  onBack: () => void;
}

export function GoogleSearch({ onBack }: GoogleSearchProps) {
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

        <Card className="border-t-4 border-t-[#1e5f3e] shadow-lg">
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <Globe className="w-8 h-8 text-[#3b82f6]" />
                </div>
              </div>
              <h2 className="mb-2">BÚSQUEDA ASISTIDA POR GOOGLE</h2>
              <p className="text-muted-foreground text-sm">
                Utilice el motor de búsqueda de Google para encontrar resoluciones
              </p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="space-y-2">
                <Label htmlFor="google-search">Términos de búsqueda</Label>
                <div className="relative">
                  <Input 
                    id="google-search" 
                    placeholder="Ingrese los términos a buscar..."
                    className="bg-input-background pr-10"
                  />
                  <Globe className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground">
                  La búsqueda se realizará en el sitio del Tribunal Supremo de Justicia
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Globe className="w-5 h-5 text-[#3b82f6] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#2c2c2c]">
                    <p className="mb-2">
                      Esta opción utiliza Google para buscar dentro del sitio web oficial del Tribunal Supremo de Justicia.
                    </p>
                    <p>
                      Los resultados se abrirán en una nueva ventana de su navegador.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  className="flex-1 bg-[#1e5f3e] hover:bg-[#164d31] text-white"
                  size="lg"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Buscar con Google
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 border-[#1e5f3e] text-[#1e5f3e] hover:bg-[#1e5f3e]/5"
                  size="lg"
                >
                  Limpiar
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
