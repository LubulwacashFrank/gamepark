import { useEffect, useState } from "react";
import { touristsAPI } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Users, Mail, Phone, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Tourist {
  _id: string;
  name: string;
  nationality: string;
  contact: string;
  email: string | null;
}

export default function Tourists() {
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTourist, setEditingTourist] = useState<Tourist | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    nationality: "",
    contact: "",
    email: "",
  });

  useEffect(() => {
    fetchTourists();
  }, []);

  const fetchTourists = async () => {
    try {
      const data = await touristsAPI.getAll();
      setTourists(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load tourists",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const touristData = {
        name: formData.name,
        nationality: formData.nationality,
        contact: formData.contact,
        email: formData.email || null,
      };

      if (editingTourist) {
        await touristsAPI.update(editingTourist._id, touristData);
        toast({ title: "Tourist updated successfully" });
      } else {
        await touristsAPI.create(touristData);
        toast({ title: "Tourist created successfully" });
      }

      setDialogOpen(false);
      resetForm();
      fetchTourists();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save tourist",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tourist?")) return;

    try {
      await touristsAPI.delete(id);
      toast({ title: "Tourist deleted successfully" });
      fetchTourists();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete tourist",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (tourist: Tourist) => {
    setEditingTourist(tourist);
    setFormData({
      name: tourist.name,
      nationality: tourist.nationality,
      contact: tourist.contact,
      email: tourist.email || "",
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingTourist(null);
    setFormData({
      name: "",
      nationality: "",
      contact: "",
      email: "",
    });
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading tourists...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Tourists</h1>
          <p className="text-muted-foreground mt-2">Manage tourist information and contacts</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Tourist
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingTourist ? "Edit Tourist" : "Add New Tourist"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nationality">Nationality</Label>
                <Input
                  id="nationality"
                  value={formData.nationality}
                  onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input
                  id="contact"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }}>
                  Cancel
                </Button>
                <Button type="submit">{editingTourist ? "Update" : "Create"} Tourist</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tourists.map((tourist) => (
          <Card key={tourist._id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg">{tourist.name}</span>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(tourist)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(tourist._id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription className="flex items-center gap-1">
                <Globe className="h-3 w-3" />
                {tourist.nationality}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{tourist.contact}</span>
              </div>
              {tourist.email && (
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{tourist.email}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {tourists.length === 0 && (
        <Card className="p-12 text-center">
          <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No tourists found. Add your first tourist to get started.</p>
        </Card>
      )}
    </div>
  );
}
