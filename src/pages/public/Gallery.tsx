import { useEffect, useState } from "react";
import { animalsAPI, parksAPI } from "@/services/api";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface GalleryItem {
    id: string;
    type: 'animal' | 'park';
    title: string;
    subtitle: string;
    imageUrl: string;
}

export default function Gallery() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [animals, parks] = await Promise.all([
                    animalsAPI.getAll(),
                    parksAPI.getAll(),
                ]);

                const galleryItems: GalleryItem[] = [
                    ...animals
                        .filter((a: any) => a.image_url)
                        .map((a: any) => ({
                            id: a._id,
                            type: 'animal' as const,
                            title: a.species,
                            subtitle: typeof a.park_id === 'object' ? a.park_id.name : 'Wildlife',
                            imageUrl: a.image_url,
                        })),
                    ...parks
                        .filter((p: any) => p.image_url)
                        .map((p: any) => ({
                            id: p._id,
                            type: 'park' as const,
                            title: p.name,
                            subtitle: p.location,
                            imageUrl: p.image_url,
                        })),
                ];

                // Shuffle items for a more interesting gallery
                setItems(galleryItems.sort(() => Math.random() - 0.5));
            } catch (error) {
                console.error("Failed to load gallery", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto py-12 text-center">
                <div className="animate-pulse">Loading gallery...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Photo Gallery</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    A visual journey through our stunning landscapes and wildlife.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                    <div
                        key={`${item.type}-${item.id}`}
                        className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer bg-muted"
                        onClick={() => setSelectedImage(item)}
                    >
                        <img
                            src={`http://localhost:5000${item.imageUrl}`}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                            <p className="text-sm text-white/80">{item.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-xl text-muted-foreground">No images found in the gallery.</p>
                </div>
            )}

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none">
                    {selectedImage && (
                        <div className="relative w-full h-[80vh] flex items-center justify-center">
                            <img
                                src={`http://localhost:5000${selectedImage.imageUrl}`}
                                alt={selectedImage.title}
                                className="max-w-full max-h-full object-contain"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                                <h2 className="text-2xl font-bold mb-1">{selectedImage.title}</h2>
                                <p className="text-lg text-white/80">{selectedImage.subtitle}</p>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
