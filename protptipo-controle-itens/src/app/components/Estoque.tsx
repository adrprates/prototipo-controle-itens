import { useState } from "react";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { ModalAdicionarItem } from "./ModalAdicionarItem";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "Em Falta": "bg-red-50 text-red-700 border border-red-200",
    "No Limite": "bg-amber-50 text-amber-700 border border-amber-200",
    "Adequado": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

const items = [
  { nome: "Arroz", categoria: "Alimento", conteudo: "5 kg", quantidade: "3 pacotes", status: "Adequado" },
  { nome: "Feijão", categoria: "Alimento", conteudo: "1 kg", quantidade: "1 pacote", status: "No Limite" },
  { nome: "Azeite", categoria: "Alimento", conteudo: "500 ml", quantidade: "0 unidades", status: "Em Falta" },
  { nome: "Macarrão", categoria: "Alimento", conteudo: "500 g", quantidade: "4 pacotes", status: "Adequado" },
  { nome: "Sabonete", categoria: "Higiene", conteudo: "90 g", quantidade: "1 unidade", status: "No Limite" },
  { nome: "Papel Higiênico", categoria: "Higiene", conteudo: "12 rolos", quantidade: "0 pacotes", status: "Em Falta" },
  { nome: "Shampoo", categoria: "Higiene", conteudo: "350 ml", quantidade: "2 frascos", status: "Adequado" },
  { nome: "Detergente", categoria: "Limpeza", conteudo: "500 ml", quantidade: "2 unidades", status: "Adequado" },
  { nome: "Água Sanitária", categoria: "Limpeza", conteudo: "1 L", quantidade: "1 frasco", status: "No Limite" },
];

export function Estoque() {
  const [showAdicionarItem, setShowAdicionarItem] = useState(false);
  const [filtroCategoria, setFiltroCategoria] = useState("Todas");
  const [filtroStatus, setFiltroStatus] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = items.filter(item => {
    const matchSearch = item.nome.toLowerCase().includes(search.toLowerCase());
    const matchCat = filtroCategoria === "Todas" || item.categoria === filtroCategoria;
    const matchStatus = filtroStatus === "Todos" || item.status === filtroStatus;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Estoque</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{items.length} itens cadastrados</p>
        </div>
        <button
          onClick={() => setShowAdicionarItem(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
          style={{ background: "var(--primary)" }}
        >
          <Plus size={16} />
          Adicionar Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar produto..."
            className="h-9 w-full pl-9 pr-4 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <SlidersHorizontal size={14} className="text-muted-foreground" />
          <select
            value={filtroCategoria}
            onChange={e => setFiltroCategoria(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option>Todas</option>
            <option>Alimento</option>
            <option>Higiene</option>
            <option>Limpeza</option>
          </select>
          <select
            value={filtroStatus}
            onChange={e => setFiltroStatus(e.target.value)}
            className="h-9 px-3 rounded-lg bg-card border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option>Todos</option>
            <option>Adequado</option>
            <option>No Limite</option>
            <option>Em Falta</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border" style={{ background: "var(--muted)" }}>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Nome</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Categoria</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Conteúdo</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Quantidade</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, i) => (
              <tr key={i} className="border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3.5 text-sm font-medium text-foreground">{item.nome}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{item.categoria}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8125rem" }}>{item.conteudo}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8125rem" }}>{item.quantidade}</td>
                <td className="px-5 py-3.5"><StatusBadge status={item.status} /></td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-3">
                    <button className="text-xs font-medium text-primary hover:underline transition-colors" style={{ color: "var(--primary)" }}>Editar</button>
                    <button className="text-xs font-medium text-red-500 hover:underline transition-colors">Remover</button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted-foreground">Nenhum item encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showAdicionarItem && <ModalAdicionarItem onClose={() => setShowAdicionarItem(false)} />}
    </div>
  );
}
