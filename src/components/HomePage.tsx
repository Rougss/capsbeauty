import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Logo } from "./Logo";
import { Sparkles, Calendar, MessageSquare, ShoppingBag, BarChart3, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8f6] to-[#f5f0eb]">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => onNavigate("auth")} className="border-primary text-primary hover:bg-primary/10">
              Connexion
            </Button>
            <Button onClick={() => onNavigate("auth")} className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90">
              Créer un compte
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">Plateforme pour professionnelles de la beauté</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] bg-clip-text text-transparent">
              Gérez votre activité beauté en toute simplicité
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              TERANGA BEAUTY vous aide à gérer vos clientes, envoyer des rappels automatiques, 
              vendre vos produits et suivre vos statistiques. Tout en un seul endroit.
            </p>
            <Button 
              size="lg" 
              onClick={() => onNavigate("auth")} 
              className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90 px-8"
            >
              Commencer gratuitement
            </Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#e8b4b8]/20 to-[#f4d9a6]/20 rounded-3xl blur-3xl"></div>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop"
              alt="Salon de beauté"
              className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif mb-4 bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] bg-clip-text text-transparent">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une suite complète d'outils pour gérer votre salon de beauté professionnellement
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl mb-2">Gestion des clientes</h3>
            <p className="text-muted-foreground">
              Gardez une trace de toutes vos clientes, leurs rendez-vous et services préférés
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="text-xl mb-2">Messages automatiques</h3>
            <p className="text-muted-foreground">
              Envoyez des rappels de resserrage, conseils et promotions automatiquement
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl mb-2">Boutique en ligne</h3>
            <p className="text-muted-foreground">
              Vendez vos produits (thiouray, parfums, mèches, huiles) facilement
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="text-xl mb-2">Statistiques détaillées</h3>
            <p className="text-muted-foreground">
              Suivez vos revenus, vos clientes fidèles et votre croissance
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl mb-2">Planification intelligente</h3>
            <p className="text-muted-foreground">
              Planifiez vos messages et rappels pour ne jamais oublier une cliente
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow border-primary/20">
            <div className="w-12 h-12 rounded-full bg-secondary/30 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h3 className="text-xl mb-2">Gain de temps</h3>
            <p className="text-muted-foreground">
              Automatisez les tâches répétitives et concentrez-vous sur votre art
            </p>
          </Card>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif mb-4 bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] bg-clip-text text-transparent">
            Rejoignez des centaines de professionnelles
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop"
            alt="Coiffure"
            className="rounded-2xl shadow-lg w-full h-64 object-cover"
          />
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=400&h=300&fit=crop"
            alt="Esthétique"
            className="rounded-2xl shadow-lg w-full h-64 object-cover"
          />
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop"
            alt="Produits beauté"
            className="rounded-2xl shadow-lg w-full h-64 object-cover"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="p-12 text-center bg-gradient-to-r from-[#e8b4b8]/10 to-[#f4d9a6]/10 border-primary/20">
          <h2 className="text-4xl font-serif mb-4">
            Prête à transformer votre activité ?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Rejoignez TERANGA BEAUTY aujourd'hui et découvrez comment gérer votre salon n'a jamais été aussi simple
          </p>
          <Button 
            size="lg" 
            onClick={() => onNavigate("auth")} 
            className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90 px-8"
          >
            Créer mon compte gratuitement
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <Logo className="justify-center mb-4" />
          <p>© 2025 TERANGA BEAUTY. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
