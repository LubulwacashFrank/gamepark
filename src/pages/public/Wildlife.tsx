import { useEffect, useState } from "react";
import { animalsAPI } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trees } from "lucide-react";

interface Animal {
    _id: string;
    species: string;
    count: number;
    park_id: { _id: string; name: string; location: string } | string;
    description: string | null;
    image_url: string | null;
}

export default function Wildlife() {
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnimals = async () => {
            try {
                const data = await animalsAPI.getAll();
                setAnimals(data);
            } catch (error) {
                console.error("Failed to load animals", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnimals();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto py-12 text-center">
                <div className="animate-pulse">Loading wildlife...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Our Wildlife</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Discover the diverse species that call our national parks home.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {animals.map((animal) => (
                    <Card key={animal._id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-none bg-card/50 backdrop-blur-sm">
                        <div className="aspect-video relative overflow-hidden">
                            {animal.image_url ? (
                                <img
                                    src={`http://localhost:5000${animal.image_url}`}
                                    alt={animal.species}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                    <Trees className="h-12 w-12 text-muted-foreground/50" />
                                </div>
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
                                <h3 className="text-2xl font-bold text-white">{animal.species}</h3>
                            </div>
                        </div>
                        <CardContent className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                                    Population: {animal.count}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                    {typeof animal.park_id === 'object' ? animal.park_id.name : 'Unknown Park'}
                                </span>
                            </div>
                            {animal.description && (
                                <p className="text-muted-foreground leading-relaxed">
                                    {animal.description}
                                </p>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {animals.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-xl text-muted-foreground">No wildlife records found.</p>
                </div>
            )}
        </div>
    );
}
