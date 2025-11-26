import { useEffect, useState } from "react";
import { animalsAPI, parksAPI, uploadImage } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Squirrel, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Animal {
  _id: string;
  species: string;
  count: number;
  park_id: { _id: string; name: string; location: string } | string;
  description: string | null;
  image_url: string | null;
}

interface Park {
  _id: string;
  name: string;
}

export default function Animals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [parks, setParks] = useState<Park[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    species: "",
    count: "",
    park_id: "",
    description: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [animalsData, parksData] = await Promise.all([
        animalsAPI.getAll(),
        parksAPI.getAll(),
      ]);

      setAnimals(animalsData);
      setParks(parksData);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setUploading(true);
      let imageUrl = editingAnimal?.image_url || null;

      // Upload image if a new file was selected
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile);
      }

      const animalData = {
        species: formData.species,
        count: parseInt(formData.count),
        park_id: formData.park_id,
        description: formData.description || null,
        image_url: imageUrl,
      };

      if (editingAnimal) {
        await animalsAPI.update(editingAnimal._id, animalData);
        toast({ title: "Animal updated successfully" });
      } else {
        await animalsAPI.create(animalData);
        toast({ title: "Animal created successfully" });
      }

      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save animal",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this animal record?")) return;

    try {
      await animalsAPI.delete(id);
      toast({ title: "Animal deleted successfully" });
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete animal",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (animal: Animal) => {
    setEditingAnimal(animal);
    setFormData({
      species: animal.species,
      count: animal.count.toString(),
      park_id: typeof animal.park_id === 'string' ? animal.park_id : animal.park_id._id,
      description: animal.description || "",
    });
    setImagePreview(animal.image_url ? `http://localhost:5000${animal.image_url}` : null);
    setSelectedFile(null);
    setDialogOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
  };

  const resetForm = () => {
    setEditingAnimal(null);
    setFormData({
      species: "",
      count: "",
      park_id: "",
      description: "",
    });
    setSelectedFile(null);
    setImagePreview(null);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading animals...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Wildlife</h1>
          <p className="text-muted-foreground mt-2">Manage animal populations in parks</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Animal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingAnimal ? "Edit Animal" : "Add New Animal"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="species">Species</Label>
                <Input
                  id="species"
                  value={formData.species}
                  onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="count">Population Count</Label>
                <Input
                  id="count"
                  type="number"
                  min="0"
                  value={formData.count}
                  onChange={(e) => setFormData({ ...formData, count: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="park_id">Park</Label>
                <Select
                  value={formData.park_id}
                  onValueChange={(value) => setFormData({ ...formData, park_id: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a park" />
                  </SelectTrigger>
                  <SelectContent>
                    {parks.map((park) => (
                      <SelectItem key={park._id} value={park._id}>
                        {park.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image">Animal Image</Label>
                <div className="space-y-2">
                  {imagePreview && (
                    <div className="relative w-full h-48 rounded-lg overflow-hidden border">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute top-2 right-2"
                        onClick={clearImage}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="flex-1"
                    />
                    {!imagePreview && (
                      <Button type="button" variant="outline" onClick={() => document.getElementById('image')?.click()}>
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Image
                      </Button>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }}>
                  Cancel
                </Button>
                <Button type="submit" disabled={uploading}>
                  {uploading ? "Uploading..." : (editingAnimal ? "Update" : "Create")} Animal
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {animals.map((animal) => (
          <Card key={animal._id} className="hover:shadow-lg transition-shadow overflow-hidden">
            {animal.image_url && (
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={`http://localhost:5000${animal.image_url}`}
                  alt={animal.species}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg">{animal.species}</span>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(animal)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(animal._id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>{typeof animal.park_id === 'object' ? animal.park_id.name : ''}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {animal.description && (
                <p className="text-sm text-muted-foreground">{animal.description}</p>
              )}
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm text-muted-foreground">Population</span>
                <span className="text-lg font-bold text-primary">{animal.count}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {animals.length === 0 && (
        <Card className="p-12 text-center">
          <Squirrel className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No animals found. Add your first animal record to get started.</p>
        </Card>
      )}
    </div>
  );
}
