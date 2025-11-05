import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Camera, Instagram, Facebook, Mail, Phone, MapPin, Save, Loader2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  
  // État du formulaire
  const [formData, setFormData] = useState({
    name: '',
    salon_name: '',
    email: '',
    phone: '',
    address: '',
    bio: '',
    instagram: '',
    facebook: '',
    avatar: null as File | null,
  });

  // Charger les données de l'utilisateur au montage
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        salon_name: user.salon_name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        bio: (user as any).bio || '',
        instagram: (user as any).instagram || '',
        facebook: (user as any).facebook || '',
        avatar: null,
      });
      
      if (user.avatar) {
        setAvatarPreview(user.avatar);
      }
    }
  }, [user]);

  // Gérer le changement de photo
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("L'image ne doit pas dépasser 5MB");
        return;
      }

      // Vérifier le type
      if (!file.type.startsWith('image/')) {
        toast.error("Le fichier doit être une image");
        return;
      }

      setFormData({ ...formData, avatar: file });
      
      // Créer un aperçu
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Créer FormData pour envoyer les fichiers
      const submitData = new FormData();
      
      // Ajouter tous les champs texte
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== 'avatar' && value) {
          submitData.append(key, value as string);
        }
      });

      // Ajouter l'avatar si présent
      if (formData.avatar) {
        submitData.append('avatar', formData.avatar);
      }

      await updateUser(submitData);
      toast.success("Profil mis à jour avec succès !");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la mise à jour";
      toast.error(errorMessage);
      console.error('Erreur mise à jour profil:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Obtenir les initiales pour l'avatar
  const getInitials = () => {
    if (!user?.name) return 'AB';
    const names = user.name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Mon profil</h1>
        <p className="text-muted-foreground">Gérez vos informations professionnelles</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Photo */}
          <Card className="p-6 border-primary/20 lg:col-span-1">
            <h2 className="text-xl mb-4">Photo de profil</h2>
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="relative">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={avatarPreview || user?.avatar} />
                    <AvatarFallback className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white text-2xl">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                  <label htmlFor="avatar-upload">
                    <Button
                      type="button"
                      size="icon"
                      className="absolute bottom-0 right-0 rounded-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90 cursor-pointer"
                      onClick={() => document.getElementById('avatar-upload')?.click()}
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </div>
              </div>
              <div className="text-center space-y-1">
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.salon_name}</p>
              </div>
            </div>
          </Card>

          {/* Profile Information */}
          <Card className="p-6 border-primary/20 lg:col-span-2">
            <h2 className="text-xl mb-4">Informations personnelles</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="full-name">Nom complet</Label>
                  <Input 
                    id="full-name" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salon-name">Nom du salon</Label>
                  <Input 
                    id="salon-name" 
                    value={formData.salon_name}
                    onChange={(e) => setFormData({ ...formData, salon_name: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input 
                      id="email" 
                      type="email" 
                      className="pl-10" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input 
                      id="phone" 
                      type="tel" 
                      className="pl-10" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse du salon</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-muted-foreground w-4 h-4" />
                  <Input 
                    id="address" 
                    className="pl-10" 
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio / Présentation</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  placeholder="Présentez votre salon et vos services..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              </div>

              <Button 
                type="submit"
                className="bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les modifications
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Social Media */}
        <Card className="p-6 border-primary/20 mt-6">
          <h2 className="text-xl mb-4">Réseaux sociaux</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram</Label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  id="instagram" 
                  className="pl-10" 
                  placeholder="@votre_salon" 
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="facebook">Facebook</Label>
              <div className="relative">
                <Facebook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  id="facebook" 
                  className="pl-10" 
                  placeholder="Votre page Facebook" 
                  value={formData.facebook}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                />
              </div>
            </div>
          </div>
        </Card>
      </form>

      {/* Gallery */}
      <Card className="p-6 border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Galerie de travaux</h2>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Camera className="w-4 h-4 mr-2" />
            Ajouter des photos
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=300&h=300&fit=crop",
            "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=300&h=300&fit=crop",
          ].map((src, index) => (
            <div key={index} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer">
              <ImageWithFallback
                src={src}
                alt={`Travail ${index + 1}`}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}