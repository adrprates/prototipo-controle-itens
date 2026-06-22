import { X } from "lucide-react";

interface ModalRegistrarUsoProps {
  onClose: () => void;
}

const inputClass = "w-full h-10 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground transition-all";

export function ModalRegistrarUso({ onClose }: ModalRegistrarUsoProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(26,25,23,0.45)", backdropFilter: "blur(2px)" }}>
      <div className="bg-card rounded-2xl shadow-xl w-[420px] overflow-hidden border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Registrar Uso</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Item</label>
            <select className={inputClass}>
              <option>Selecione um item…</option>
              <option>Arroz</option>
              <option>Feijão</option>
              <option>Sabonete</option>
              <option>Detergente</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Quantidade Utilizada</label>
            <input type="number" defaultValue={1} className={inputClass} />
          </div>

          <div className="rounded-lg bg-amber-50 border border-amber-100 px-4 py-3">
            <p className="text-xs text-amber-700">O estoque será atualizado automaticamente após o registro.</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30">
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground hover:bg-muted transition-all">
            Cancelar
          </button>
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--primary)" }}>
            Registrar
          </button>
        </div>
      </div>
    </div>
  );
}
