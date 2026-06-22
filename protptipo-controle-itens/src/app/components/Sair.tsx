import { useNavigate } from "react-router";
import { LogOut, X } from "lucide-react";

export function Sair() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-full">
      <div className="bg-card border border-border rounded-2xl p-8 w-96 text-center shadow-sm">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
          <LogOut size={24} className="text-red-500" />
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Sair do sistema</h2>
        <p className="text-sm text-muted-foreground mb-7">
          Deseja realmente encerrar a sessão? Você precisará fazer login novamente para acessar o sistema.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-card text-foreground transition-all hover:bg-muted"
          >
            <X size={15} />
            Cancelar
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-red-500 transition-all hover:bg-red-600"
          >
            <LogOut size={15} />
            Sair
          </button>
        </div>
      </div>
    </div>
  );
}
