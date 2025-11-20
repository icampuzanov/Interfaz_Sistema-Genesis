import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowLeft, ChevronRight, TreePine } from "lucide-react";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";

interface JurisprudenceTreeProps {
  onBack: () => void;
}

interface TreeItem {
  id: string;
  title: string;
  count: number;
  children?: TreeItem[];
}

const treeData: TreeItem[] = [
  {
    id: "penal",
    title: "Derecho Penal",
    count: 312,
    children: [
      { id: "penal-1", title: "Derecho Penal Sustantivo", count: 156 },
      { id: "penal-2", title: "Derecho Procesal Penal", count: 156 },
    ]
  },
  {
    id: "civil",
    title: "Derecho Civil",
    count: 198,
    children: [
      { id: "civil-1", title: "Derecho Procesal Civil", count: 99 },
      { id: "civil-2", title: "Derecho Civil Sustantivo", count: 99 },
    ]
  },
  {
    id: "familia",
    title: "Derecho de Familia",
    count: 145,
    children: [
      { id: "familia-1", title: "Derecho Sustantivo de Familia", count: 72 },
      { id: "familia-2", title: "Derecho Procesal de Familia", count: 73 },
    ]
  },
  {
    id: "ninez",
    title: "Derecho de la niñez y adolescencia",
    count: 89,
    children: [
      { id: "ninez-1", title: "Derecho procesal de la niñez y adolescencia", count: 44 },
      { id: "ninez-2", title: "Derechos sustantivo de la niñez y adolescencia", count: 45 },
    ]
  },
  {
    id: "comercial",
    title: "Derecho Comercial",
    count: 234,
    children: [
      { id: "comercial-1", title: "Sociedades comerciales", count: 45 },
      { id: "comercial-2", title: "Títulos valores", count: 38 },
      { id: "comercial-3", title: "Contratos comerciales", count: 42 },
      { id: "comercial-4", title: "Derecho de la libre competencia", count: 35 },
      { id: "comercial-5", title: "Sucursales", count: 28 },
      { id: "comercial-6", title: "Operaciones comerciales", count: 46 },
    ]
  },
  {
    id: "trabajo",
    title: "Derecho del Trabajo",
    count: 178,
    children: [
      { id: "trabajo-1", title: "Derecho Laboral Sustantivo", count: 92 },
      { id: "trabajo-2", title: "Derecho Procesal del Trabajo", count: 68 },
      { id: "trabajo-3", title: "Disposiciones generales", count: 18 },
    ]
  },
  {
    id: "tributario",
    title: "Derecho Tributario",
    count: 125,
    children: [
      { id: "tributario-1", title: "Derecho Tributario Sustantivo", count: 67 },
      { id: "tributario-2", title: "Derecho Procesal Tributario", count: 58 },
    ]
  },
  {
    id: "administrativo",
    title: "Derecho Administrativo",
    count: 156,
    children: [
      { id: "admin-1", title: "Derecho Administrativo Sustantivo", count: 82 },
      { id: "admin-2", title: "Derecho Procesal Administrativo", count: 74 },
    ]
  },
  {
    id: "masc",
    title: "Métodos Alternativos a la Resolución de Conflictos",
    count: 67,
    children: [
      { id: "masc-1", title: "Arbitraje", count: 28 },
      { id: "masc-2", title: "Arbitraje técnico", count: 18 },
      { id: "masc-3", title: "Conciliación", count: 21 },
    ]
  },
  {
    id: "seguridad-social",
    title: "Derecho de la Seguridad Social",
    count: 203,
    children: [
      { id: "ss-1", title: "Largo plazo", count: 32 },
      { id: "ss-2", title: "Principios y derechos", count: 28 },
      { id: "ss-3", title: "Corto Plazo", count: 30 },
      { id: "ss-4", title: "Aportes", count: 25 },
      { id: "ss-5", title: "Procedimiento judicial de impugnación", count: 22 },
      { id: "ss-6", title: "Responsabilidad primaria recae en empleador sobre sus empleados para que accedan a sistemas de seguridad social de corto y largo plazo", count: 18 },
      { id: "ss-7", title: "Elementos comunes de procedimiento", count: 26 },
      { id: "ss-8", title: "Compensación de cotizaciones", count: 22 },
    ]
  },
  {
    id: "constitucional",
    title: "Derecho Constitucional",
    count: 189,
    children: [
      { id: "const-1", title: "Derecho Procesal Constitucional", count: 98 },
      { id: "const-2", title: "Derecho Constitucional sustantivo", count: 91 },
    ]
  },
  {
    id: "aduanero",
    title: "Derecho Aduanero",
    count: 112,
    children: [
      { id: "aduanero-1", title: "Procedimiento Administrativo", count: 34 },
      { id: "aduanero-2", title: "Regimen Aduanero", count: 42 },
      { id: "aduanero-3", title: "Tributos", count: 28 },
      { id: "aduanero-4", title: "Principios", count: 8 },
    ]
  },
  {
    id: "internacional",
    title: "Derecho Internacional",
    count: 78,
    children: [
      { id: "internacional-1", title: "Derecho Internacional Privado", count: 45 },
      { id: "internacional-2", title: "Derecho comunitario", count: 33 },
    ]
  },
];

function TreeItemComponent({ item, level = 0 }: { item: TreeItem; level?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <div 
        className="py-3 px-4 rounded-lg hover:bg-[#1e5f3e]/5 transition-colors cursor-pointer flex items-center justify-between group"
        style={{ marginLeft: `${level * 1.5}rem` }}
      >
        <span className="text-[#2c2c2c] group-hover:text-[#1e5f3e] transition-colors">
          {item.title}
        </span>
        <span className="px-2 py-1 bg-[#1e5f3e]/10 text-[#1e5f3e] rounded-full text-xs">
          {item.count}
        </span>
      </div>
    );
  }

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <div 
          className="py-3 px-4 rounded-lg hover:bg-[#1e5f3e]/5 transition-colors cursor-pointer flex items-center justify-between group"
          style={{ marginLeft: `${level * 1.5}rem` }}
        >
          <div className="flex items-center gap-2">
            <ChevronRight 
              className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`}
            />
            <span className="group-hover:text-[#1e5f3e] transition-colors">
              {item.title}
            </span>
          </div>
          <span className="px-2 py-1 bg-[#1e5f3e]/10 text-[#1e5f3e] rounded-full text-xs">
            {item.count}
          </span>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {item.children?.map((child) => (
          <TreeItemComponent key={child.id} item={child} level={level + 1} />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export function JurisprudenceTree({ onBack }: JurisprudenceTreeProps) {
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

        <Card className="border-t-4 border-t-[#1e5f3e] shadow-lg">
          <div className="p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <TreePine className="w-8 h-8 text-[#22c55e]" />
                </div>
              </div>
              <h2 className="mb-2">ÁRBOL DE JURISPRUDENCIA</h2>
              <p className="text-muted-foreground text-sm">
                Permite navegar sobre el Árbol de Jurisprudencia y consultar la jurisprudencia sistematizada en las diferentes líneas
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex gap-3">
                  <TreePine className="w-5 h-5 text-[#22c55e] flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-[#2c2c2c]">
                    <p>
                      Navegue por las diferentes áreas del derecho y seleccione un tema específico 
                      para ver la jurisprudencia relacionada. Los números indican la cantidad de 
                      documentos disponibles en cada categoría.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {treeData.map((item) => (
                  <TreeItemComponent key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}