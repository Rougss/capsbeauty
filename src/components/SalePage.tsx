import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Plus, DollarSign, CreditCard, TrendingUp, Calendar, Trash2 } from "lucide-react";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import saleService from '../services/sale.service';
import productService from '../services/product.service';
import serviceService from '../services/service.service';
import clientService from '../services/client.service';
import { toast } from 'sonner';

interface Sale {
  id: number;
  type: 'service' | 'product';
  client?: any;
  service?: any;
  product?: any;
  amount: number;
  quantity: number;
  total: number;
  payment_method: string;
  notes?: string;
  sale_date: string;
}

export function SalePage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    type: 'product' as 'service' | 'product',
    client_id: '',
    service_id: '',
    product_id: '',
    amount: '',
    quantity: '1',
    payment_method: 'cash',
    notes: '',
    sale_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [salesData, productsData, servicesData, clientsData, statsData] = await Promise.all([
        saleService.getAll(),
        productService.getAll(),
        serviceService.getAll(),
        clientService.getAll(),
        saleService.getStats()
      ]);
      
      setSales(salesData.data || salesData);
      setProducts(productsData);
      setServices(servicesData);
      setClients(clientsData);
      setStats(statsData);
    } catch (error) {
      toast.error("Erreur lors du chargement des données");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductChange = (productId: string) => {
    const product = products.find(p => p.id.toString() === productId);
    if (product) {
      setFormData({
        ...formData,
        product_id: productId,
        amount: product.price.toString()
      });
    }
  };

  const handleServiceChange = (serviceId: string) => {
    const service = services.find(s => s.id.toString() === serviceId);
    if (service) {
      setFormData({
        ...formData,
        service_id: serviceId,
        amount: service.price.toString()
      });
    }
  };

  const handleAddSale = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.type === 'product' && !formData.product_id) {
      toast.error("Veuillez sélectionner un produit");
      return;
    }
    
    if (formData.type === 'service' && !formData.service_id) {
      toast.error("Veuillez sélectionner un service");
      return;
    }

    try {
      const saleData = {
        type: formData.type,
        client_id: formData.client_id ? parseInt(formData.client_id) : undefined,
        service_id: formData.type === 'service' && formData.service_id ? parseInt(formData.service_id) : undefined,
        product_id: formData.type === 'product' && formData.product_id ? parseInt(formData.product_id) : undefined,
        amount: parseFloat(formData.amount),
        quantity: parseInt(formData.quantity),
        payment_method: formData.payment_method as any,
        notes: formData.notes,
        sale_date: formData.sale_date
      };

      await saleService.create(saleData);
      toast.success("Vente enregistrée avec succès !");
      setIsDialogOpen(false);
      resetForm();
      loadData();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'enregistrement";
      toast.error(errorMessage);
    }
  };

  const handleDeleteSale = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette vente ?")) return;
    
    try {
      await saleService.delete(id);
      toast.success("Vente supprimée");
      loadData();
    } catch (error) {
      toast.error("Erreur lors de la suppression");
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'product',
      client_id: '',
      service_id: '',
      product_id: '',
      amount: '',
      quantity: '1',
      payment_method: 'cash',
      notes: '',
      sale_date: new Date().toISOString().split('T')[0]
    });
  };

 const getPaymentIcon = (method: string) => {
  switch (method) {
    case 'cash': return <DollarSign className="w-4 h-4" />;
    case 'wave': return <img src="/logos/images.png" alt="Wave" className="w-4 h-4" />;
    case 'orange_money': return <img src="/logos/orange-money-logo.png" alt="Orange Money" className="w-4 h-4" />;
    case 'bank_transfer': return <CreditCard className="w-4 h-4" />;
    default: return <CreditCard className="w-4 h-4" />;
  }
};

  const getPaymentLabel = (method: string) => {
    const labels: any = {
      cash: 'Espèces',
      wave: 'Wave',
      orange_money: 'Orange Money',
      bank_transfer: 'Virement',
      other: 'Autre'
    };
    return labels[method] || method;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-2">
              Ventes & Revenus
            </h1>
            <p className="text-gray-600">Enregistrez et suivez toutes vos transactions</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all">
                <Plus className="w-4 h-4 mr-2" />
                Nouvelle vente
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[90vh]">
              <DialogHeader>
                <DialogTitle>Enregistrer une vente</DialogTitle>
                <DialogDescription>
                  Remplissez les informations de la vente
                </DialogDescription>
              </DialogHeader>
              
              {/* Contenu avec scroll */}
              <div className="overflow-y-auto max-h-[50vh] space-y-4 px-1 pb-4">
                <div>
                  <Label>Type de vente *</Label>
                  <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product">Produit</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.type === 'product' && (
                  <div>
                    <Label>Produit *</Label>
                    <Select value={formData.product_id} onValueChange={handleProductChange}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Sélectionner un produit" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map(product => (
                          <SelectItem key={product.id} value={product.id.toString()}>
                            {product.name} - {product.price} FCFA (Stock: {product.stock})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {formData.type === 'service' && (
                  <div>
                    <Label>Service *</Label>
                    <Select value={formData.service_id} onValueChange={handleServiceChange}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Sélectionner un service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map(service => (
                          <SelectItem key={service.id} value={service.id.toString()}>
                            {service.name} - {service.price} FCFA
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <Label>Cliente (optionnel)</Label>
                  <Select value={formData.client_id} onValueChange={(value) => setFormData({ ...formData, client_id: value })}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue placeholder="Sélectionner une cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map(client => (
                        <SelectItem key={client.id} value={client.id.toString()}>
                          {client.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Prix unitaire (FCFA) *</Label>
                    <Input 
                      type="number" 
                      placeholder="5000" 
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <Label>Quantité *</Label>
                    <Input 
                      type="number" 
                      min="1"
                      placeholder="1" 
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="mt-1.5"
                    />
                  </div>
                </div>

                {formData.amount && formData.quantity && (
                  <div className="p-3 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Total à payer</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {(parseFloat(formData.amount) * parseInt(formData.quantity)).toLocaleString()} FCFA
                    </p>
                  </div>
                )}

                <div>
                  <Label>Mode de paiement *</Label>
                  <Select value={formData.payment_method} onValueChange={(value) => setFormData({ ...formData, payment_method: value })}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cash">💵 Espèces</SelectItem>
                      
                      <SelectItem value="wave">
                         <div className="flex items-center gap-2">
                               <img src="/logos/images.png" alt="Wave" className="w-5 h-5" />
                              <span>Wave</span>
                         </div>
                      </SelectItem>
                      <SelectItem value="orange_money">
                     <div className="flex items-center gap-2">
                        <img src="/logos/orange-money-logo.png" alt="Orange Money" className="w-5 h-5" />
                        <span>Orange Money</span>
                     </div>
                     </SelectItem>
                  
                      <SelectItem value="other">💳 Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Date de vente *</Label>
                  <Input 
                    type="date" 
                    value={formData.sale_date}
                    onChange={(e) => setFormData({ ...formData, sale_date: e.target.value })}
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label>Notes (optionnel)</Label>
                  <Textarea 
                    placeholder="Informations supplémentaires..." 
                    rows={3} 
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="mt-1.5"
                  />
                </div>
              </div>

              {/* Footer avec le bouton - toujours visible */}
              <DialogFooter className="sticky bottom-0 bg-white pt-4 border-t z-50">
                <Button 
                  onClick={handleAddSale}
                  className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white"
                >
                  Enregistrer la vente
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-white/80 backdrop-blur border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Aujourd'hui</p>
                    <p className="text-3xl font-bold text-gray-900">{(stats.today_revenue / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-gray-500 mt-1">FCFA</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-green-100 to-green-50 rounded-xl">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="bg-white/80 backdrop-blur border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">Ce mois</p>
                    <p className="text-3xl font-bold text-gray-900">{(stats.month_revenue / 1000).toFixed(1)}K</p>
                    <p className="text-xs text-gray-500 mt-1">FCFA</p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
            </Card>

            {stats.payment_methods && stats.payment_methods.map((pm: any, idx: number) => (
              <Card key={idx} className="bg-white/80 backdrop-blur border-0 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{getPaymentLabel(pm.payment_method)}</p>
                      <p className="text-3xl font-bold text-gray-900">{(pm.total / 1000).toFixed(0)}K</p>
                      <p className="text-xs text-gray-500 mt-1">FCFA</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-purple-100 to-purple-50 rounded-xl">
                      {getPaymentIcon(pm.payment_method)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Sales List */}
        <Card className="bg-white/80 backdrop-blur border-0 shadow-sm">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Historique des ventes</h2>
            <div className="space-y-3">
              {sales.length > 0 ? (
                sales.map((sale) => (
                  <Card key={sale.id} className="bg-gray-50/50 border-0 hover:shadow-md transition-shadow">
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge className={sale.type === 'product' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}>
                              {sale.type === 'product' ? '📦 Produit' : '✨ Service'}
                            </Badge>
                            <h3 className="font-semibold text-gray-900">
                              {sale.type === 'product' ? sale.product?.name : sale.service?.name}
                            </h3>
                          </div>
                          
                          {sale.client && (
                            <p className="text-sm text-gray-600 mb-2">Cliente: {sale.client.name}</p>
                          )}
                          
                          <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                              {getPaymentIcon(sale.payment_method)}
                              <span className="text-gray-600">{getPaymentLabel(sale.payment_method)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-600">{new Date(sale.sale_date).toLocaleDateString('fr-FR')}</span>
                            </div>
                            <span className="text-gray-600">Qté: {sale.quantity}</span>
                          </div>
                          
                          {sale.notes && (
                            <p className="text-sm text-gray-500 mt-2 italic">{sale.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-2xl font-bold text-emerald-600">{sale.total.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">FCFA</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                            onClick={() => handleDeleteSale(sale.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 mb-1">Aucune vente enregistrée</p>
                  <p className="text-sm text-gray-400">Commencez par enregistrer votre première vente</p>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}