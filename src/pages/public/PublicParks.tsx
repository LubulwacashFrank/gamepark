import { useEffect, useState } from "react";
import { parksAPI } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, DollarSign, Star, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Park {
    _id: string;
    name: string;
    location: string;
    entry_fee: number;
    rating: number | null;
    description: string | null;
    image_url: string | null;
}

export default function PublicParks() {
    const [parks, setParks] = useState<Park[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchParks = async () => {
            try {
                const data = await parksAPI.getAll();
                setParks(data);
            } catch (error) {
                console.error("Failed to load parks", error);
            } finally {
                setLoading(false);
            }
        };

        fetchParks();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto py-12 text-center">
                <div className="animate-pulse">Loading parks...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Explore Our Parks</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Experience the breathtaking beauty of Uganda's most spectacular national parks.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {parks.map((park) => (
                    <Card key={park._id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-none bg-card/50 backdrop-blur-sm group">
                        <div className="aspect-[16/9] relative overflow-hidden">
                            {park.image_url ? (
                                <img
                                    src={`http://localhost:5000${park.image_url}`}
                                    alt={park.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                    <Trees className="h-16 w-16 text-muted-foreground/50" />
                                </div>
                            )}
                            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-semibold">{park.rating || "N/A"}</span>
                            </div>
                        </div>
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{park.name}</h3>
                                    <div className="flex items-center text-muted-foreground">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        {park.location}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold text-primary">
                                        {park.entry_fee.toLocaleString()} UGX
                                    </div>
                                    <div className="text-xs text-muted-foreground">Entry Fee</div>
                                </div>
                            </div>

                            {park.description && (
                                <p className="text-muted-foreground mb-6 line-clamp-3">
                                    {park.description}
                                </p>
                            )}

                            <Button asChild className="w-full">
                                <Link to={`/bookings?park=${park._id}`}>Book a Visit</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {parks.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-xl text-muted-foreground">No parks found.</p>
                </div>
            )}
        </div>
    );
}
