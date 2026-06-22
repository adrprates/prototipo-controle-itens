import { X, Trash2, Plus } from "lucide-react";

interface ModalRegistrarCompraProps {
  onClose: () => void;
}

const inputClass = "w-full h-9 px-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all";

const itemsIniciais = [
  { nome: "Arroz", quantidade: "2", unidade: "Pacotes" },
  { nome: "Sabonete", quantidade: "5", unidade: "Unidades" },
];

export function ModalRegistrarCompra({ onClose }: ModalRegistrarCompraProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(26,25,23,0.45)", backdropFilter: "blur(2px)" }}>
      <div className="bg-card rounded-2xl shadow-xl w-[600px] overflow-hidden border border-border">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Registrar Compra</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-3 max-h-[60vh] overflow-y-auto">
          {itemsIniciais.map((item, i) => (
            <div key={i} className="border border-border rounded-xl p-4">
              <div className="grid grid-cols-5 gap-3 items-end">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Item</label>
                  <select className={inputClass}>
                    <option>{item.nome}</option>
                    <option>Feijão</option>
                    <option>Detergente</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Quantidade</label>
                  <input type="number" defaultValue={item.quantidade} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">Unidade</label>
                  <select className={inputClass}>
                    <option>{item.unidade}</option>
                    <option>Pacotes</option>
                    <option>Frascos</option>
                  </select>
                </div>
                <div className="flex justify-end">
                  <button className="w-9 h-9 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition-colors border border-transparent hover:border-red-100">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
            <Plus size={15} />
            Adicionar item à compra
          </button>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30">
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground hover:bg-muted transition-all">
            Cancelar
          </button>
          <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--primary)" }}>
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}
