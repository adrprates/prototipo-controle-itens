import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Package, ShoppingCart, LogOut, Search, ChevronRight } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/estoque", label: "Estoque", icon: Package },
  { to: "/compras", label: "Compras", icon: ShoppingCart },
];

export function Layout() {
  const location = useLocation();

  const getPageName = () => {
    switch (location.pathname) {
      case "/": return "Dashboard";
      case "/estoque": return "Estoque";
      case "/compras": return "Compras";
      case "/sair": return "Sair";
      default: return "Dashboard";
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 flex flex-col flex-shrink-0" style={{ background: "var(--sidebar)" }}>
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b" style={{ borderColor: "var(--sidebar-border)" }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--primary)" }}>
              <Package size={16} color="white" strokeWidth={2} />
            </div>
            <span className="text-sm font-semibold leading-tight" style={{ color: "var(--sidebar-foreground)" }}>
              Itens<br />
              <span className="font-normal opacity-70 text-xs">Essenciais</span>
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {navItems.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{
                  background: active ? "var(--primary)" : "transparent",
                  color: active ? "#FFFFFF" : "rgba(232,234,240,0.7)",
                }}
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Divider + Sair */}
        <div className="px-3 pb-4 border-t pt-3" style={{ borderColor: "var(--sidebar-border)" }}>
          <Link
            to="/sair"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
            style={{ color: "rgba(232,234,240,0.55)" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
              (e.currentTarget as HTMLElement).style.color = "rgba(232,234,240,0.9)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "rgba(232,234,240,0.55)";
            }}
          >
            <LogOut size={17} strokeWidth={1.8} />
            Sair
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{getPageName()}</span>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Pesquisar..."
                className="h-9 pl-9 pr-4 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent w-52 transition-all placeholder:text-muted-foreground"
              />
            </div>
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold text-primary-foreground" style={{ background: "var(--primary)" }}>
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
