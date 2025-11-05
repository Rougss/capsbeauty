import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { MessageSquare, Send, Clock, CheckCircle, Calendar as CalendarIcon } from "lucide-react";
import messageService from '../services/message.service';
import clientService from '../services/client.service';
import { toast } from 'sonner';

interface Message {
 id?: number; // <-- rendre optionnel
  client_id: number;
  message: string;
  type: 'reminder' | 'promotion' | 'custom';
  scheduled_at?: string;
  status: 'draft' | 'scheduled' | 'sent';
  client?: any;
}

export function MessagesPage() {
  const [date, setDate] = useState<Date>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    client_id: '',
    type: '',
    message: '',
    scheduled_at: ''
  });

  const messageTemplates: { [key: string]: string } = {
    resserrage: "Bonjour ! Il est temps de refaire votre resserrage. Prenez RDV dès maintenant 💕",
    promotion: "🎉 Offre spéciale ! Bénéficiez de -20% sur nos services cette semaine. Contactez-nous vite !",
    conseil: "💡 Conseil beauté : N'oubliez pas d'hydrater vos cheveux quotidiennement pour les garder en bonne santé.",
    retouche: "Coucou ! Votre couleur commence à s'estomper ? Il est temps de faire une retouche ✨",
    custom: ""
  };

  // Mapping des types côté frontend vers backend
  const typeMapping: { [key: string]: 'reminder' | 'promotion' | 'custom' } = {
    resserrage: 'reminder',
    conseil: 'reminder',
    retouche: 'reminder',
    promotion: 'promotion',
    custom: 'custom'
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [messagesData, clientsData] = await Promise.all([
        messageService.getAll(),
        clientService.getAll()
      ]);
      setMessages(messagesData);
      setClients(clientsData);
    } catch (error) {
      toast.error("Erreur lors du chargement des données");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTypeChange = (type: string) => {
    setFormData({ 
      ...formData, 
      type,
      message: messageTemplates[type] || ''
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.client_id || !formData.message || !formData.type) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    try {
      const messageData: Message = {
        client_id: parseInt(formData.client_id),
        message: formData.message,
        type: typeMapping[formData.type], // mapping pour correspondre au type backend
        scheduled_at: date ? date.toISOString() : undefined,
        status: date ? 'scheduled' : 'sent'
      };

      await messageService.create(messageData);
      toast.success(date ? "Message planifié avec succès !" : "Message envoyé avec succès !");

      // Réinitialiser le formulaire
      setFormData({ client_id: '', type: '', message: '', scheduled_at: '' });
      setDate(undefined);

      // Recharger les messages
      loadData();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'envoi";
      toast.error(errorMessage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-xl">Chargement des messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Messages automatiques</h1>
        <p className="text-muted-foreground">Créez et planifiez vos messages de rappel et promotions</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Create Message */}
        <Card className="p-6 border-primary/20">
          <h2 className="text-xl mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Créer un nouveau message
          </h2>
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="message-type">Type de message *</Label>
              <Select value={formData.type} onValueChange={handleTypeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="resserrage">Rappel resserrage</SelectItem>
                  <SelectItem value="promotion">Promotion</SelectItem>
                  <SelectItem value="conseil">Conseil beauté</SelectItem>
                  <SelectItem value="retouche">Retouche couleur</SelectItem>
                  <SelectItem value="custom">Message personnalisé</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="client">Cliente *</Label>
              <Select value={formData.client_id} onValueChange={(value) => setFormData({ ...formData, client_id: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez une cliente" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id.toString()}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message-content">Contenu du message *</Label>
              <Textarea
                id="message-content"
                placeholder="Écrivez votre message..."
                rows={6}
                className="resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
              <p className="text-xs text-muted-foreground">
                💡 Utilisez des emojis pour rendre vos messages plus attractifs
              </p>
            </div>

            <div className="space-y-2">
              <Label>Date d'envoi (optionnelle)</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }) : "Envoyer maintenant"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <Button type="submit" className="w-full bg-gradient-to-r from-[#e8b4b8] to-[#f4d9a6] text-white hover:opacity-90">
              <Send className="w-4 h-4 mr-2" />
              {date ? "Planifier le message" : "Envoyer maintenant"}
            </Button>
          </form>
        </Card>

        {/* Message Templates */}
        <Card className="p-6 border-primary/20">
          <h2 className="text-xl mb-4">Modèles de messages</h2>
          <div className="space-y-3">
            {Object.entries(messageTemplates).map(([key, template]) => (
              <div 
                key={key} 
                className="p-4 rounded-lg bg-muted hover:bg-muted/80 cursor-pointer transition-colors"
                onClick={() => setFormData({ ...formData, type: key, message: template })}
              >
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="border-primary/30 text-primary capitalize">
                    {key}
                  </Badge>
                </div>
                <p className="text-sm">{template}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Scheduled Messages */}
      <Card className="p-6 border-primary/20">
        <h2 className="text-xl mb-4">Messages planifiés et envoyés</h2>
        <div className="space-y-4">
          {messages.length > 0 ? (
            messages.map((message) => (
              <div key={message.id} className="p-4 rounded-lg border border-border hover:border-primary/30 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      message.status === "sent" 
                        ? "bg-green-100 text-green-600" 
                        : "bg-amber-100 text-amber-600"
                    }`}>
                      {message.status === "sent" ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="font-medium">{message.type}</p>
                      <p className="text-sm text-muted-foreground">
                        {message.client?.name || "Cliente"}
                      </p>
                    </div>
                  </div>
                  <Badge variant={message.status === "sent" ? "default" : "outline"} className={
                    message.status === "sent" 
                      ? "bg-green-100 text-green-700 hover:bg-green-100" 
                      : "border-amber-300 text-amber-700"
                  }>
                    {message.status === "sent" ? "Envoyé" : 
                     message.status === "scheduled" ? "Planifié" : "Brouillon"}
                  </Badge>
                </div>
                <p className="text-sm mb-3 p-3 bg-muted rounded">{message.message}</p>
                {message.scheduled_at && (
                  <p className="text-xs text-muted-foreground">
                    {message.status === "sent" ? "Envoyé le" : "Prévu pour le"} {new Date(message.scheduled_at).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-center py-8 text-muted-foreground">Aucun message pour le moment</p>
          )}
        </div>
      </Card>
    </div>
  );
}
