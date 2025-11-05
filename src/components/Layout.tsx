import { ReactNode } from "react";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { Users, MessageSquare, ShoppingBag, User, BarChart3, Menu, LogOut, DollarSign } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "sonner";


interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Layout({ children, currentPage, onNavigate }: LayoutProps) {
  const { user, logout } = useAuth();

  const menuItems = [
    { id: "dashboard", label: "Tableau de bord", icon: BarChart3 },
    { id: "clients", label: "Mes clientes", icon: Users },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "shop", label: "Boutique", icon: ShoppingBag },
    { id: "sale", label: "Ventes", icon: DollarSign },
    { id: "profile", label: "Profil", icon: User },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Déconnexion réussie");
      onNavigate("home");
    } catch (error) {
      toast.error("Erreur lors de la déconnexion");
    }
  };

  const MenuContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-sidebar-border">
        <Logo size="md" />
        {user && (
          <div className="mt-4 text-sm">
            <p className="font-medium">{user.name}</p>
            <p className="text-muted-foreground text-xs">{user.email}</p>
          </div>
        )}
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start ${
                isActive 
                  ? "bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:bg-destructive/10"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Déconnexion
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-sidebar-border bg-sidebar flex-col">
        <MenuContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-sidebar-border p-4 flex items-center justify-between">
        <Logo size="sm" />
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <MenuContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto md:pt-0 pt-16">
        {children}
      </main>
    </div>
  );
}