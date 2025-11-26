import { useEffect, useState } from "react";
import { guidesAPI, parksAPI } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, UserCog, Award, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Guide {
  _id: string;
  name: string;
  experience: number;
  park_id: { _id: string; name: string } | string;
  specialization: string | null;
  contact: string | null;
}

interface Park {
  _id: string;
  name: string;
}

export default function Guides() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [parks, setParks] = useState<Park[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingGuide, setEditingGuide] = useState<Guide | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    experience: "",
    park_id: "",
    specialization: "",
    contact: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [guidesData, parksData] = await Promise.all([
        guidesAPI.getAll(),
        parksAPI.getAll(),
      ]);

      setGuides(guidesData);
      setParks(parksData);
    } catch (error: any) {
      console.error('Error fetching data:', error);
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
      const guideData = {
        name: formData.name.trim(),
        experience: parseInt(formData.experience),
        park_id: formData.park_id,
        specialization: formData.specialization.trim() || null,
        contact: formData.contact.trim() || null,
      };

      if (editingGuide) {
        await guidesAPI.update(editingGuide._id, guideData);
        toast({ title: "Guide updated successfully" });
      } else {
        await guidesAPI.create(guideData);
        toast({ title: "Guide created successfully" });
      }

      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      console.error('Error saving guide:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to save guide",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this guide?")) return;

    try {
      await guidesAPI.delete(id);
      toast({ title: "Guide deleted successfully" });
      fetchData();
    } catch (error: any) {
      console.error('Error deleting guide:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete guide",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (guide: Guide) => {
    setEditingGuide(guide);
    setFormData({
      name: guide.name,
      experience: guide.experience.toString(),
      park_id: typeof guide.park_id === 'string' ? guide.park_id : guide.park_id._id,
      specialization: guide.specialization || "",
      contact: guide.contact || "",
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingGuide(null);
    setFormData({
      name: "",
      experience: "",
      park_id: "",
      specialization: "",
      contact: "",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          Loading guides...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Park Guides</h1>
          <p className="text-muted-foreground mt-2">Manage park guides and their expertise</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Guide
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{editingGuide ? "Edit Guide" : "Add New Guide"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter guide's full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  max="50"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="park_id">Assigned Park</Label>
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
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  placeholder="e.g., Bird Watching, Big Cat Tracking"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input
                  id="contact"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => { setDialogOpen(false); resetForm(); }}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {editingGuide ? "Update" : "Create"} Guide
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <Card key={guide._id} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg font-semibold">{guide.name}</span>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(guide)}
                    className="h-8 w-8"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(guide._id)}
                    className="h-8 w-8 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription className="text-base font-medium text-foreground">
                {typeof guide.park_id === 'object' ? guide.park_id.name : "No park assigned"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              <div className="flex items-center gap-2 text-sm">
                <Award className="h-4 w-4 text-accent" />
                <span className="font-semibold">{guide.experience} years experience</span>
              </div>
              {guide.specialization && (
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">Specialization: </span>
                  {guide.specialization}
                </div>
              )}
              {guide.contact && (
                <div className="flex items-center gap-2 text-sm pt-2 border-t">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono">{guide.contact}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {guides.length === 0 && !loading && (
        <Card className="p-12 text-center">
          <UserCog className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No guides found</h3>
          <p className="text-muted-foreground">Add your first guide to get started.</p>
        </Card>
      )}
    </div>
  );
}