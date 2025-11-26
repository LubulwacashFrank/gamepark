import { useEffect, useState } from "react";
import { bookingsAPI, touristsAPI, parksAPI } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Calendar as CalendarIcon, Users, DollarSign } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface Booking {
  _id: string;
  tourist_id: { _id: string; name: string } | string;
  park_id: { _id: string; name: string; entry_fee: number } | string;
  visit_date: string;
  number_of_people: number;
  status: string;
  total_amount: number | null;
}

interface Tourist {
  _id: string;
  name: string;
}

interface Park {
  _id: string;
  name: string;
  entry_fee: number;
}

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [parks, setParks] = useState<Park[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    tourist_id: "",
    park_id: "",
    visit_date: "",
    number_of_people: "1",
    status: "pending",
    total_amount: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (formData.park_id && formData.number_of_people) {
      const park = parks.find((p) => p._id === formData.park_id);
      if (park) {
        const total = park.entry_fee * parseInt(formData.number_of_people);
        setFormData((prev) => ({ ...prev, total_amount: total.toString() }));
      }
    }
  }, [formData.park_id, formData.number_of_people, parks]);

  const fetchData = async () => {
    try {
      const [bookingsData, touristsData, parksData] = await Promise.all([
        bookingsAPI.getAll(),
        touristsAPI.getAll(),
        parksAPI.getAll(),
      ]);

      setBookings(bookingsData);
      setTourists(touristsData);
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
      const bookingData = {
        tourist_id: formData.tourist_id,
        park_id: formData.park_id,
        visit_date: formData.visit_date,
        number_of_people: parseInt(formData.number_of_people),
        status: formData.status,
        total_amount: parseFloat(formData.total_amount),
      };

      if (editingBooking) {
        await bookingsAPI.update(editingBooking._id, bookingData);
        toast({ title: "Booking updated successfully" });
      } else {
        await bookingsAPI.create(bookingData);
        toast({ title: "Booking created successfully" });
      }

      setDialogOpen(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save booking",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;

    try {
      await bookingsAPI.delete(id);
      toast({ title: "Booking deleted successfully" });
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete booking",
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (booking: Booking) => {
    setEditingBooking(booking);
    setFormData({
      tourist_id: typeof booking.tourist_id === 'string' ? booking.tourist_id : booking.tourist_id._id,
      park_id: typeof booking.park_id === 'string' ? booking.park_id : booking.park_id._id,
      visit_date: booking.visit_date,
      number_of_people: booking.number_of_people.toString(),
      status: booking.status,
      total_amount: booking.total_amount?.toString() || "",
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingBooking(null);
    setFormData({
      tourist_id: "",
      park_id: "",
      visit_date: "",
      number_of_people: "1",
      status: "pending",
      total_amount: "",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-700 dark:text-green-300";
      case "completed":
        return "bg-blue-500/20 text-blue-700 dark:text-blue-300";
      case "cancelled":
        return "bg-red-500/20 text-red-700 dark:text-red-300";
      default:
        return "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300";
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading bookings...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Bookings</h1>
          <p className="text-muted-foreground mt-2">Manage park visit bookings and reservations</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Booking
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingBooking ? "Edit Booking" : "Add New Booking"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tourist_id">Tourist</Label>
                <Select
                  value={formData.tourist_id}
                  onValueChange={(value) => setFormData({ ...formData, tourist_id: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a tourist" />
                  </SelectTrigger>
                  <SelectContent>
                    {tourists.map((tourist) => (
                      <SelectItem key={tourist._id} value={tourist._id}>
                        {tourist.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                        {park.name} - {park.entry_fee.toLocaleString()} UGX
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="visit_date">Visit Date</Label>
                <Input
                  id="visit_date"
                  type="date"
                  value={formData.visit_date}
                  onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="number_of_people">Number of People</Label>
                <Input
                  id="number_of_people"
                  type="number"
                  min="1"
                  value={formData.number_of_people}
                  onChange={(e) => setFormData({ ...formData, number_of_people: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => setFormData({ ...formData, status: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="total_amount">Total Amount (UGX)</Label>
                <Input
                  id="total_amount"
                  type="number"
                  step="0.01"
                  value={formData.total_amount}
                  onChange={(e) => setFormData({ ...formData, total_amount: e.target.value })}
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); resetForm(); }}>
                  Cancel
                </Button>
                <Button type="submit">{editingBooking ? "Update" : "Create"} Booking</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {bookings.map((booking) => (
          <Card key={booking._id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-lg">{typeof booking.tourist_id === 'object' ? booking.tourist_id.name : ''}</div>
                  <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(booking)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(booking._id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>{typeof booking.park_id === 'object' ? booking.park_id.name : ''}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <span>{new Date(booking.visit_date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{booking.number_of_people} {booking.number_of_people === 1 ? "person" : "people"}</span>
              </div>
              {booking.total_amount && (
                <div className="flex items-center gap-2 text-sm pt-2 border-t">
                  <DollarSign className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{booking.total_amount.toLocaleString()} UGX</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {bookings.length === 0 && (
        <Card className="p-12 text-center">
          <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No bookings found. Add your first booking to get started.</p>
        </Card>
      )}
    </div>
  );
}
