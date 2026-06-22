import { useState } from "react";
import { Package, AlertTriangle, XCircle, TrendingUp } from "lucide-react";
import { ModalAdicionarItem } from "./ModalAdicionarItem";
import { ModalRegistrarUso } from "./ModalRegistrarUso";
import { ModalRegistrarCompra } from "./ModalRegistrarCompra";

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

const atencaoItems = [
  { nome: "Arroz", categoria: "Alimento", conteudo: "5 kg", quantidade: "0 pacotes", status: "Em Falta" },
  { nome: "Azeite", categoria: "Alimento", conteudo: "500 ml", quantidade: "0 unidades", status: "Em Falta" },
  { nome: "Papel Higiênico", categoria: "Higiene", conteudo: "12 rolos", quantidade: "0 pacotes", status: "Em Falta" },
  { nome: "Feijão", categoria: "Alimento", conteudo: "1 kg", quantidade: "1 pacote", status: "No Limite" },
  { nome: "Sabonete", categoria: "Higiene", conteudo: "90 g", quantidade: "1 unidade", status: "No Limite" },
];

export function Dashboard() {
  const [showAdicionarItem, setShowAdicionarItem] = useState(false);
  const [showRegistrarUso, setShowRegistrarUso] = useState(false);
  const [showRegistrarCompra, setShowRegistrarCompra] = useState(false);

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-foreground">Visão Geral</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Resumo do estoque em 19 de junho de 2026</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--secondary)" }}>
            <Package size={20} style={{ color: "var(--primary)" }} />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total de Itens</p>
            <p className="text-3xl font-semibold text-foreground mt-1">12</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-amber-50">
            <AlertTriangle size={20} className="text-amber-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Itens no Limite</p>
            <p className="text-3xl font-semibold text-foreground mt-1">3</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-red-50">
            <XCircle size={20} className="text-red-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Itens em Falta</p>
            <p className="text-3xl font-semibold text-foreground mt-1">5</p>
          </div>
        </div>
      </div>

      {/* Attention Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Itens que Precisam de Atenção</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{atencaoItems.length} itens requerem ação</p>
          </div>
          <TrendingUp size={16} className="text-muted-foreground" />
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border" style={{ background: "var(--muted)" }}>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Nome</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Categoria</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Conteúdo</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Quantidade</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {atencaoItems.map((item, i) => (
              <tr key={i} className="border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors">
                <td className="px-5 py-3.5 text-sm font-medium text-foreground">{item.nome}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{item.categoria}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>{item.conteudo}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>{item.quantidade}</td>
                <td className="px-5 py-3.5"><StatusBadge status={item.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowAdicionarItem(true)}
          className="px-5 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:opacity-80"
          style={{ background: "var(--primary)" }}
        >
          + Adicionar Item
        </button>
        <button
          onClick={() => setShowRegistrarUso(true)}
          className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground transition-all hover:bg-muted"
        >
          Registrar Uso
        </button>
        <button
          onClick={() => setShowRegistrarCompra(true)}
          className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground transition-all hover:bg-muted"
        >
          Registrar Compra
        </button>
      </div>

      {showAdicionarItem && <ModalAdicionarItem onClose={() => setShowAdicionarItem(false)} />}
      {showRegistrarUso && <ModalRegistrarUso onClose={() => setShowRegistrarUso(false)} />}
      {showRegistrarCompra && <ModalRegistrarCompra onClose={() => setShowRegistrarCompra(false)} />}
    </div>
  );
}
