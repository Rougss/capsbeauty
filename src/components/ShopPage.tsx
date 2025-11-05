import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Plus, Search, Edit, Trash2, Package, AlertTriangle } from "lucide-react";
import { Textarea } from "./ui/textarea";
import productService from '../services/product.service';
import { toast } from 'sonner';

interface Product {
  id: number;
  name: string;
  category?: string;
  price: number;
  image?: string;
  stock: number;
  description?: string;
}

export function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: ''
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getAll();
      setProducts(data);
    } catch (error) {
      toast.error("Erreur lors du chargement des produits");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.stock) {
      toast.error("Le nom, le prix et le stock sont obligatoires");
      return;
    }

    try {
      const productData = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        description: formData.description
      };

      await productService.create(productData);
      toast.success("Produit ajouté avec succès !");
      setIsDialogOpen(false);
      setFormData({ name: '', category: '', price: '', stock: '', description: '' });
      loadProducts();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'ajout";
      toast.error(errorMessage);
    }
  };

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingProduct) return;

    try {
      const productData = {
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        description: formData.description
      };

      await productService.update(editingProduct.id, productData);
      toast.success("Produit modifié avec succès !");
      setIsEditDialogOpen(false);
      setEditingProduct(null);
      setFormData({ name: '', category: '', price: '', stock: '', description: '' });
      loadProducts();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la modification";
      toast.error(errorMessage);
    }
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category || '',
      price: product.price.toString(),
      stock: product.stock.toString(),
      description: product.description || ''
    });
    setIsEditDialogOpen(true);
  };

  const handleDeleteProduct = async (id: number) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?")) return;
    
    try {
      await productService.delete(id);
      toast.success("Produit supprimé avec succès");
      loadProducts();
    } catch (error) {
      toast.error("Erreur lors de la suppression");
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (product.category && product.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const lowStockCount = products.filter(p => p.stock <= 10).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl">Chargement des produits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Gestion du stock</h1>
          <p className="text-muted-foreground">Gérez l'inventaire de vos produits</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un produit
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Ajouter un nouveau produit</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="product-name">Nom du produit *</Label>
                <Input 
                  id="product-name" 
                  placeholder="Ex: Huile d'argan" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-category">Catégorie</Label>
                <Input 
                  id="product-category" 
                  placeholder="Ex: Soins, Mèches, Parfums..." 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-price">Prix (FCFA) *</Label>
                <Input 
                  id="product-price" 
                  type="number" 
                  placeholder="2000" 
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-stock">Stock disponible *</Label>
                <Input 
                  id="product-stock" 
                  type="number" 
                  placeholder="50" 
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-description">Description</Label>
                <Textarea 
                  id="product-description" 
                  placeholder="Décrivez votre produit..." 
                  rows={3} 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <Button 
                onClick={handleAddProduct}
                className="w-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90"
              >
                Ajouter le produit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total produits</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
            <Package className="w-8 h-8 text-primary opacity-50" />
          </div>
        </Card>
        <Card className="p-4 border-primary/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Valeur du stock</p>
              <p className="text-2xl font-bold">{totalValue.toLocaleString()} FCFA</p>
            </div>
            <Package className="w-8 h-8 text-green-500 opacity-50" />
          </div>
        </Card>
        <Card className="p-4 border-amber-500/20 bg-amber-50/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-700">Stock faible</p>
              <p className="text-2xl font-bold text-amber-700">{lowStockCount}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-amber-500" />
          </div>
        </Card>
      </div>

      <Card className="p-6 border-primary/20">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Card key={product.id} className="p-4 border-primary/20 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-medium">{product.name}</h3>
                      {product.category && (
                        <Badge variant="outline" className="text-xs">
                          {product.category}
                        </Badge>
                      )}
                      {product.stock <= 10 && (
                        <Badge variant="outline" className="text-xs border-amber-500 text-amber-700 bg-amber-50">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Stock faible
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {product.description || "Aucune description"}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="font-medium text-primary">{product.price.toLocaleString()} FCFA</span>
                      <span className="text-muted-foreground">Stock: {product.stock} unités</span>
                      <span className="text-muted-foreground">Valeur: {(product.price * product.stock).toLocaleString()} FCFA</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-primary text-primary hover:bg-primary/10"
                      onClick={() => openEditDialog(product)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-destructive text-destructive hover:bg-destructive/10"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Aucun produit trouvé</p>
            </div>
          )}
        </div>
      </Card>

      {/* Dialog d'édition */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Modifier le produit</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-product-name">Nom du produit *</Label>
              <Input 
                id="edit-product-name" 
                placeholder="Ex: Huile d'argan" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-product-category">Catégorie</Label>
              <Input 
                id="edit-product-category" 
                placeholder="Ex: Soins, Mèches, Parfums..." 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-product-price">Prix (FCFA) *</Label>
              <Input 
                id="edit-product-price" 
                type="number" 
                placeholder="2000" 
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-product-stock">Stock disponible *</Label>
              <Input 
                id="edit-product-stock" 
                type="number" 
                placeholder="50" 
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-product-description">Description</Label>
              <Textarea 
                id="edit-product-description" 
                placeholder="Décrivez votre produit..." 
                rows={3} 
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <Button 
              onClick={handleEditProduct}
              className="w-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90"
            >
              Enregistrer les modifications
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}