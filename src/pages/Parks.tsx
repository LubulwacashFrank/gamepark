import { useEffect, useState } from "react";
import { parksAPI, uploadImage } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, MapPin, DollarSign, Star, Trees, Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Park {
  _id: string;
  name: string;
  location: string;
  entry_fee: number;
  rating: number | null;
  description: string | null;
  image_url: string | null;
}

export default function Parks() {
  const [parks, setParks] = useState<Park[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPark, setEditingPark] = useState<Park | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    entry_fee: "",
    rating: "",
    description: "",
    image_url: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchParks();
  }, []);

  const fetchParks = async () => {
    try {
      const data = await parksAPI.getAll();
      setParks(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load parks",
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
      let imageUrl = editingPark?.image_url || null;

      // Upload image if a new file was selected
      if (selectedFile) {
        imageUrl = await uploadImage(selectedFile);
      }

      const parkData = {
        name: formData.name,
        location: formData.location,
        entry_fee: parseFloat(formData.entry_fee),
        rating: formData.rating ? parseFloat(formData.rating) : null,
        description: formData.description || null,
        image_url: imageUrl,
      };

      if (editingPark) {
        await parksAPI.update(editingPark._id, parkData);
        toast({ title: "Park updated successfully" });
      } else {
        await parksAPI.create(parkData);
        toast({ title: "Park created successfully" });
      }

      setDialogOpen(false);
      resetForm();
      fetchParks();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save park",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this park?")) return;

    try {
      await parksAPI.delete(id);
      toast({ title: "Park deleted successfully" });
      fetchParks();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete park",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (park: Park) => {
    setEditingPark(park);
    setFormData({
      name: park.name,
      location: park.location,
      entry_fee: park.entry_fee.toString(),
      rating: park.rating?.toString() || "",
      description: park.description || "",
      image_url: park.image_url || "",
    });
    setImagePreview(park.image_url ? `http://localhost:5000${park.image_url}` : null);
    setSelectedFile(null);
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingPark(null);
    setFormData({
      name: "",
      location: "",
      entry_fee: "",
      rating: "",
      description: "",
      image_url: "",
    });
    setSelectedFile(null);
    setImagePreview(null);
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

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading parks...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Game Parks</h1>
          <p className="text-muted-foreground mt-2">Manage national parks and reserves</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Park
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPark ? "Edit Park" : "Add New Park"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Park Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="entry_fee">Entry Fee (UGX)</Label>
                  <Input
                    id="entry_fee"
                    type="number"
                    value={formData.entry_fee}
                    onChange={(e) => setFormData({ ...formData, entry_fee: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rating">Rating (0-5)</Label>
                  <Input
                    id="rating"
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                  />
                </div>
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
                <Label htmlFor="image">Park Image</Label>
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
                  {uploading ? "Uploading..." : (editingPark ? "Update" : "Create")} Park
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {parks.map((park) => (
          <Card key={park._id} className="hover:shadow-lg transition-shadow overflow-hidden">
            {park.image_url && (
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={`http://localhost:5000${park.image_url}`}
                  alt={park.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg">{park.name}</span>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(park)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(park._id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {park.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {park.description && (
                <p className="text-sm text-muted-foreground">{park.description}</p>
              )}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm">
                  <DollarSign className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{park.entry_fee.toLocaleString()} UGX</span>
                </div>
                {park.rating && (
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="font-semibold">{park.rating}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {parks.length === 0 && (
        <Card className="p-12 text-center">
          <Trees className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No parks found. Add your first park to get started.</p>
        </Card>
      )}
    </div>
  );
}
