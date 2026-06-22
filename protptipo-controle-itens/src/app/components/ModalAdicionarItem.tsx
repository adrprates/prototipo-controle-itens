import { X } from "lucide-react";

interface ModalAdicionarItemProps {
  onClose: () => void;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputClass = "w-full h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground transition-all";

export function ModalAdicionarItem({ onClose }: ModalAdicionarItemProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(26,25,23,0.45)", backdropFilter: "blur(2px)" }}>
      <div className="bg-card rounded-2xl shadow-xl w-[500px] overflow-hidden border border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Adicionar Item</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <Field label="Nome do Item">
            <input type="text" defaultValue="Arroz" className={inputClass} />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Categoria">
              <select className={inputClass}>
                <option>Alimento</option>
                <option>Higiene</option>
                <option>Limpeza</option>
              </select>
            </Field>
            <Field label="Conteúdo (ex: 5 kg, 500 ml)">
              <input type="text" defaultValue="5 kg" className={inputClass} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Quantidade Atual">
              <input type="number" defaultValue={3} className={inputClass} />
            </Field>
            <Field label="Unidade">
              <select className={inputClass}>
                <option>Pacotes</option>
                <option>Unidades</option>
                <option>Frascos</option>
                <option>Caixas</option>
              </select>
            </Field>
          </div>

          <Field label="Quantidade Mínima (ideal)">
            <input type="number" defaultValue={2} className={inputClass} />
          </Field>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30">
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground hover:bg-muted transition-all">
            Cancelar
          </button>
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--primary)" }}>
            Salvar Item
          </button>
        </div>
      </div>
    </div>
  );
}
