import { useState } from "react";
import { FileText, ShoppingCart, AlertCircle, AlertTriangle, Printer } from "lucide-react";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    "Em Falta": "bg-red-50 text-red-700 border border-red-200",
    "No Limite": "bg-amber-50 text-amber-700 border border-amber-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] ?? "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

const itensEmFalta = [
  { nome: "Arroz", categoria: "Alimento", conteudo: "5 kg", qtdNecessaria: "0 + 3", status: "Em Falta" },
  { nome: "Azeite", categoria: "Alimento", conteudo: "500 ml", qtdNecessaria: "0 + 2", status: "Em Falta" },
  { nome: "Papel Higiênico", categoria: "Higiene", conteudo: "12 rolos", qtdNecessaria: "0 + 2", status: "Em Falta" },
];

const itensNoLimite = [
  { nome: "Feijão", categoria: "Alimento", conteudo: "1 kg", qtdNecessaria: "1 + 2", status: "No Limite" },
  { nome: "Sabonete", categoria: "Higiene", conteudo: "90 g", qtdNecessaria: "1 + 2", status: "No Limite" },
  { nome: "Água Sanitária", categoria: "Limpeza", conteudo: "1 L", qtdNecessaria: "1 + 1", status: "No Limite" },
];

const todos = [...itensEmFalta, ...itensNoLimite];

function TabelaCompras({ items, icon: Icon, title, color }: {
  items: typeof itensEmFalta;
  icon: React.ElementType;
  title: string;
  color: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="px-5 py-3.5 border-b border-border flex items-center gap-2.5" style={{ background: "var(--muted)" }}>
        <Icon size={15} style={{ color }} />
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <span className="ml-auto text-xs font-medium text-muted-foreground">{items.length} {items.length === 1 ? "item" : "itens"}</span>
      </div>
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Nome</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Categoria</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Conteúdo</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Qtd. necessária (atual + faltam)</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i} className="border-b border-border last:border-b-0 hover:bg-muted/40 transition-colors">
              <td className="px-5 py-3.5 text-sm font-medium text-foreground">{item.nome}</td>
              <td className="px-5 py-3.5 text-sm text-muted-foreground">{item.categoria}</td>
              <td className="px-5 py-3.5 text-sm text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8125rem" }}>{item.conteudo}</td>
              <td className="px-5 py-3.5 text-sm font-medium text-foreground" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8125rem" }}>{item.qtdNecessaria}</td>
              <td className="px-5 py-3.5"><StatusBadge status={item.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PreviewPDF() {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="mx-auto" style={{ maxWidth: 680 }}>
        {/* PDF page simulation */}
        <div className="border border-gray-200 rounded shadow-sm bg-white p-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          {/* PDF Header */}
          <div className="flex justify-between items-start pb-5 mb-5 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Lista de Compras</h2>
              <p className="text-xs text-gray-500 mt-0.5">Sistema de Controle de Itens Essenciais</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Data de emissão</p>
              <p className="text-sm font-semibold text-gray-700">19/06/2026</p>
            </div>
          </div>

          {/* Summary row */}
          <div className="flex gap-6 mb-5">
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Total de itens</p>
              <p className="text-xl font-bold text-gray-900">{todos.length}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Em falta</p>
              <p className="text-xl font-bold text-red-600">{itensEmFalta.length}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide">No limite</p>
              <p className="text-xl font-bold text-amber-600">{itensNoLimite.length}</p>
            </div>
          </div>

          {/* PDF Table */}
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr style={{ background: "#F5F4F0" }}>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border border-gray-200">Nome</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border border-gray-200">Categoria</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border border-gray-200">Conteúdo</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border border-gray-200">Qtd. necessária</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide border border-gray-200">Status</th>
              </tr>
            </thead>
            <tbody>
              {todos.map((item, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? "#FFFFFF" : "#FAFAFA" }}>
                  <td className="px-3 py-2.5 border border-gray-200 font-medium text-gray-900">{item.nome}</td>
                  <td className="px-3 py-2.5 border border-gray-200 text-gray-600">{item.categoria}</td>
                  <td className="px-3 py-2.5 border border-gray-200 text-gray-600" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}>{item.conteudo}</td>
                  <td className="px-3 py-2.5 border border-gray-200 font-medium text-gray-900" style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}>{item.qtdNecessaria}</td>
                  <td className="px-3 py-2.5 border border-gray-200">
                    <span className={`text-xs font-medium ${item.status === "Em Falta" ? "text-red-700" : "text-amber-700"}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Footer */}
          <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400">Gerado automaticamente pelo sistema</p>
            <p className="text-xs text-gray-400">Página 1 de 1</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Compras() {
  const [showPDF, setShowPDF] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Compras</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Lista gerada automaticamente com base no estoque atual</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground transition-all hover:bg-muted">
            <FileText size={15} />
            Criar do Zero
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground transition-all hover:bg-muted">
            Editar Lista
          </button>
          <button
            onClick={() => setShowPDF(!showPDF)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
            style={{ background: "var(--primary)" }}
          >
            <Printer size={15} />
            {showPDF ? "Fechar PDF" : "Gerar PDF"}
          </button>
        </div>
      </div>

      {/* Section heading */}
      <div className="flex items-center gap-2">
        <ShoppingCart size={16} style={{ color: "var(--primary)" }} />
        <h2 className="text-sm font-semibold text-foreground">Lista de Compras (Recomendada)</h2>
      </div>

      <TabelaCompras
        items={itensEmFalta}
        icon={AlertCircle}
        title="Itens em Falta"
        color="#C0392B"
      />

      <TabelaCompras
        items={itensNoLimite}
        icon={AlertTriangle}
        title="Itens no Limite"
        color="#B45309"
      />

      {showPDF && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Printer size={16} className="text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">Pré-visualização — Lista de Compras (PDF)</h2>
          </div>
          <PreviewPDF />
        </div>
      )}
    </div>
  );
}
