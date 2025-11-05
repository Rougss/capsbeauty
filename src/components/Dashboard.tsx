import { useEffect, useState } from 'react';
import { Card } from "./ui/card";
import { Users, TrendingUp, ShoppingBag, Calendar, Bell } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import dashboardService from '../services/dashboard.service';
import { toast } from 'sonner';

export function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (error) {
      toast.error("Erreur lors du chargement des statistiques");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl">Chargement des statistiques...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl text-muted-foreground">Aucune donnée disponible</p>
      </div>
    );
  }

  const statsCards = [
    { 
      label: "Total clientes", 
      value: stats.totalClients || 0, 
      change: "+12%", 
      icon: Users, 
      color: "from-[#e8b4b8] to-[#f4d9a6]" 
    },
    { 
      label: "Revenus ce mois", 
      value: `${stats.revenue || 0} FCFA`, 
      change: "+23%", 
      icon: TrendingUp, 
      color: "from-[#f4d9a6] to-[#e8b4b8]" 
    },
    { 
      label: "Produits vendus", 
      value: stats.productsSold || 0, 
      change: "+8%", 
      icon: ShoppingBag, 
      color: "from-[#e8b4b8] to-[#c9a9ae]" 
    },
    { 
      label: "RDV ce mois", 
      value: stats.appointmentsThisMonth || 0, 
      change: "+15%", 
      icon: Calendar, 
      color: "from-[#c9a9ae] to-[#f4d9a6]" 
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d'ensemble de votre activité</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 border-primary/20">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  {stat.change}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <Card className="p-6 border-primary/20">
          <h2 className="text-xl mb-4">Activité récente</h2>
          <div className="space-y-4">
            {stats.recentAppointments && stats.recentAppointments.length > 0 ? (
              stats.recentAppointments.map((appointment: any, index: number) => (
                <div key={index} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] flex items-center justify-center text-white">
                      {appointment.client?.name?.charAt(0) || "?"}
                    </div>
                    <div>
                      <p className="font-medium">{appointment.client?.name || "Cliente inconnue"}</p>
                      <p className="text-sm text-muted-foreground">{appointment.service?.name || "Service"}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={appointment.status === "completed" ? "default" : "outline"} 
                      className={appointment.status === "completed" ? "bg-primary/20 text-primary border-primary/30" : ""}
                    >
                      {appointment.status === "completed" ? "Terminé" : 
                       appointment.status === "confirmed" ? "Confirmé" :
                       appointment.status === "cancelled" ? "Annulé" : "En attente"}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(appointment.appointment_date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Aucune activité récente</p>
            )}
          </div>
        </Card>

        {/* Reminders */}
        <Card className="p-6 border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Rappels à envoyer</h2>
            <Bell className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-4">
            {stats.upcomingAppointments && stats.upcomingAppointments.length > 0 ? (
              stats.upcomingAppointments.map((appointment: any, index: number) => (
                <div key={index} className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{appointment.client?.name || "Cliente"}</p>
                    <Badge variant="outline" className="text-xs">
                      {new Date(appointment.appointment_date).toLocaleDateString('fr-FR')}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {appointment.service?.name || "Service"}
                  </p>
                  <Button size="sm" className="w-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90">
                    Envoyer le rappel
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">Aucun rappel à envoyer</p>
            )}
          </div>
        </Card>
      </div>

      {/* Top Products */}
      <Card className="p-6 border-primary/20">
        <h2 className="text-xl mb-4">Produits les plus vendus</h2>
        <div className="space-y-4">
          {stats.topProducts && stats.topProducts.length > 0 ? (
            stats.topProducts.map((product: any, index: number) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sold || 0} unités vendues</p>
                  </div>
                  <p className="font-medium text-primary">{product.revenue || 0} FCFA</p>
                </div>
                <Progress value={Math.min((product.sold / 30) * 100, 100)} className="h-2" />
              </div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-8">Aucun produit vendu ce mois</p>
          )}
        </div>
      </Card>
    </div>
  );
}