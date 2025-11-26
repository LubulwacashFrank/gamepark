import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageIcon, MapPin, Clock, Globe } from "lucide-react";
import clsx from "clsx";

/**
 * Explore.tsx
 * Stunning public-facing tourist experience page for GameParkManagementSystem
 * - Video hero
 * - Animals showcase + detail dialog
 * - Parks showcase + detail dialog
 * - Gallery with lightbox
 *
 * Notes:
 * - Replace placeholder image/video urls with your own assets or supabase-hosted images.
 * - Uses shadcn UI components already present in your project.
 */

type Animal = {
  id: string;
  name: string;
  short: string;
  bio: string;
  img: string;
  facts?: string[];
};

type Park = {
  id: string;
  name: string;
  short: string;
  img: string;
  desc: string;
  fees?: string;
  activities?: string[];
  bestTime?: string;
};

const ANIMALS: Animal[] = [
  {
    id: "lion",
    name: "African Lion",
    short: "The king of the savannah",
    bio: "Lions are social big cats often spotted in prides across Uganda's savannahs. They favor open plains and are active during dawn and dusk.",
    img: "https://images.unsplash.com/photo-1552410260-90b22f0b43c6?q=80&w=1400&auto=format&fit=crop",
    facts: ["Lives in prides", "Top predator", "Heartrate up to 40-50 bpm when resting"],
  },
  {
    id: "elephant",
    name: "Savannah Elephant",
    short: "Gentle giants of the plains",
    bio: "Elephants are intelligent herbivores known for their family bonds and long migrations. They are commonly seen near waterholes.",
    img: "https://images.unsplash.com/photo-1508674861872-a51e34d34b09?q=80&w=1400&auto=format&fit=crop",
    facts: ["Largest land mammal", "Excellent memory", "Matriarchal herds"],
  },
  {
    id: "giraffe",
    name: "Rothschild Giraffe",
    short: "Tall browsers on acacia trees",
    bio: "Giraffes feed on high tree foliage using their long necks and have unique coat patterns. Look for them at sunrise.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1400&auto=format&fit=crop",
    facts: ["Sleeps very little", "Tongue up to 45cm", "Silent grazers"],
  },
];

const PARKS: Park[] = [
  {
    id: "queen-elizabeth",
    name: "Queen Elizabeth National Park",
    short: "Tree-climbing lions & crater lakes",
    img: "https://images.unsplash.com/photo-1562408590-e32931084e23?q=80&w=1400&auto=format&fit=crop",
    desc: "A diverse ecosystem famous for tree-climbing lions, boat safaris on the Kazinga Channel and spectacular crater lakes.",
    fees: "$30 - $50 (varies by activity)",
    activities: ["Game drives", "Boat safari", "Birding", "Cultural tours"],
    bestTime: "June - September (dry season)",
  },
  {
    id: "murchison-falls",
    name: "Murchison Falls National Park",
    short: "Where the Nile explodes through rock",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1400&auto=format&fit=crop",
    desc: "Home to the powerful Murchison Falls — a narrow gorge where the Nile bursts through rock, surrounded by open savannahs.",
    fees: "$35 - $60 (varies by activity)",
    activities: ["Boat trips to the falls", "Game drives", "Hiking", "Falls viewpoint"],
    bestTime: "December - February, June - August",
  },
  {
    id: "bwindi",
    name: "Bwindi Impenetrable Forest",
    short: "Mountain gorillas and ancient forest",
    img: "https://images.unsplash.com/photo-1543877087-ebf71fde2be1?q=80&w=1400&auto=format&fit=crop",
    desc: "A UNESCO World Heritage site and one of the best places in the world for gorilla trekking and dense forest biodiversity.",
    fees: "$50 - $100 (gorilla permits vary)",
    activities: ["Gorilla trekking", "Guided forest walks", "Bird watching"],
    bestTime: "June - September, December - February",
  },
];

function IconRow({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-3 text-sm text-muted-foreground">{children}</div>;
}

export default function Explore() {
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [selectedPark, setSelectedPark] = useState<Park | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-foreground">
      {/* NAVBAR */}
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="max-w-7xl w-full px-6">
          <div className="bg-gradient-to-bl from-white/60 to-white/30 dark:from-black/40 dark:to-black/20 backdrop-blur-md rounded-xl shadow-lg px-4 py-3 flex items-center justify-between pointer-events-auto">
            <div className="flex items-center gap-4">
              <Link to="/" className="font-extrabold text-lg">GamePark</Link>
              <nav className="hidden md:flex gap-4 text-sm">
                <a href="#hero" className="hover:text-yellow-500">Home</a>
                <a href="#animals" className="hover:text-yellow-500">Wildlife</a>
                <a href="#parks" className="hover:text-yellow-500">Parks</a>
                <a href="#gallery" className="hover:text-yellow-500">Gallery</a>
              </nav>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => document.getElementById("parks")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Parks
              </Button>
              <Button variant="ghost" onClick={() => document.getElementById("animals")?.scrollIntoView({ behavior: "smooth" })}>
                Wildlife
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO (VIDEO) */}
      <section id="hero" className="relative h-[520px] md:h-[620px] mt-6">
        <video
          className="absolute inset-0 w-full h-full object-cover brightness-90"
          autoPlay
          muted
          loop
          playsInline
          src="https://cdn.coverr.co/videos/coverr-elephant-tearing-up-grass-5767/1080p.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
              Experience Uganda — Wild, Timeless, Unforgettable
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90">
              Discover wildlife safaris, scenic parks, gorilla encounters and cultural journeys across the Pearl of Africa.
            </p>

            <div className="mt-6 flex gap-4">
              <Button onClick={() => document.getElementById("animals")?.scrollIntoView({ behavior: "smooth" })}>
                Meet the Wildlife
              </Button>
              <Button variant="outline" onClick={() => document.getElementById("parks")?.scrollIntoView({ behavior: "smooth" })}>
                See Parks & Tours
              </Button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4" /> Top Parks
                </div>
                <div className="text-xs mt-1 text-white/90">Queen Elizabeth, Murchison, Bwindi</div>
              </div>

              <div className="bg-white/10 p-3 rounded-lg">
                <div className="flex items-center gap-2 font-semibold">
                  <Clock className="h-4 w-4" /> Best Season
                </div>
                <div className="text-xs mt-1 text-white/90">Dry seasons: Jun–Sep, Dec–Feb</div>
              </div>
            </div>
          </div>

          {/* Floating badges right side (desktop) */}
          <div className="hidden lg:flex ml-auto gap-4">
            <div className="bg-white/20 rounded-2xl p-4 shadow-lg backdrop-blur-sm">
              <ImageIcon className="h-6 w-6 text-white" />
              <div className="mt-2 text-white font-semibold">Epic Photography</div>
              <div className="text-white/80 text-xs mt-1">Sunrise & sunset colors</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4 shadow-lg backdrop-blur-sm">
              <Globe className="h-6 w-6 text-white" />
              <div className="mt-2 text-white font-semibold">Cultural Tours</div>
              <div className="text-white/80 text-xs mt-1">Local guides & community visits</div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">

        {/* ANIMALS SECTION */}
        <section id="animals" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Meet the Wildlife</h2>
              <p className="text-muted-foreground mt-1">Spot the stars of Uganda’s natural stage.</p>
            </div>
            <div className="hidden md:flex gap-3">
              <Button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>See Gallery</Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {ANIMALS.map((animal) => (
              <article
                key={animal.id}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 bg-gradient-to-br from-white to-white/90 dark:from-gray-800 dark:to-gray-800/80"
              >
                <div className="relative h-56">
                  <img
                    src={animal.img}
                    alt={animal.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                <div className="p-4">
                  <h3 className="text-xl font-semibold">{animal.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{animal.short}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <Button variant="ghost" onClick={() => setSelectedAnimal(animal)}>Learn more</Button>
                    <Button onClick={() => setLightbox(animal.img)} variant="outline">View photo</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PARKS SECTION */}
        <section id="parks" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Explore National Parks</h2>
              <p className="text-muted-foreground mt-1">From roaring falls to misty forests.</p>
            </div>
            <div className="hidden md:flex gap-3">
              <Button onClick={() => alert("Open tours modal or navigate to booking page")}>Book a Tour</Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {PARKS.map((park) => (
              <article key={park.id} className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 bg-card">
                <div className="relative h-52">
                  <img src={park.img} alt={park.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{park.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{park.short}</p>
                  <div className="mt-3 flex gap-2">
                    <Button variant="ghost" onClick={() => setSelectedPark(park)}>Details</Button>
                    <Button onClick={() => setLightbox(park.img)} variant="outline">View photo</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Photo Gallery</h2>
              <p className="text-muted-foreground mt-1">Capture moments from across the parks.</p>
            </div>
            <div className="hidden md:flex gap-3">
              <Button onClick={() => setLightbox(ANIMALS[0].img)}>Open Lightbox</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ANIMALS.concat(PARKS as any).slice(0, 8).map((item: any, idx: number) => (
              <div
                key={idx}
                className={clsx("rounded-lg overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition", idx % 3 === 0 ? "md:row-span-2 md:col-span-2" : "")}
                onClick={() => setLightbox(item.img)}
              >
                <img src={item.img} alt={item.name || `gallery-${idx}`} className="w-full h-44 object-cover transform hover:scale-110 transition" />
              </div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-300 p-8 text-black">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Plan your adventure</h3>
              <p className="mt-1">Custom itineraries, local guides, and photographic safaris — ready when you are.</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => alert("Open plan/trip modal or navigate to booking page")}>Start Planning</Button>
              <Button variant="ghost" onClick={() => document.getElementById("parks")?.scrollIntoView({ behavior: "smooth" })}>View Parks</Button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-100 dark:bg-gray-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <div>
              <div className="font-bold">GamePark</div>
              <div className="mt-2">Experience Uganda — safaris, culture, and nature.</div>
            </div>
            <div className="flex gap-6">
              <div>Contact</div>
              <div>Privacy</div>
              <div>Terms</div>
            </div>
          </div>
          <div className="mt-6 text-xs">© {new Date().getFullYear()} GamePark Management System</div>
        </div>
      </footer>

      {/* ANIMAL DIALOG */}
      <Dialog open={!!selectedAnimal} onOpenChange={(open) => { if (!open) setSelectedAnimal(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedAnimal?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedAnimal && (
              <>
                <img src={selectedAnimal.img} alt={selectedAnimal.name} className="w-full h-64 object-cover rounded-lg" />
                <p className="text-sm text-muted-foreground">{selectedAnimal.bio}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Facts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc pl-5 text-sm">
                        {selectedAnimal.facts?.map((f, i) => <li key={i}>{f}</li>)}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Where to Spot</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <IconRow>
                        <MapPin className="h-4 w-4" /> Queen Elizabeth • Murchison
                      </IconRow>
                      <div className="mt-2 text-sm text-muted-foreground">
                        Best seen early morning or late afternoon.
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedAnimal(null)}>Close</Button>
                  <Button onClick={() => alert("Navigate to booking or park details")}>Book Safari</Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* PARK DIALOG */}
      <Dialog open={!!selectedPark} onOpenChange={(open) => { if (!open) setSelectedPark(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedPark?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedPark && (
              <>
                <img src={selectedPark.img} alt={selectedPark.name} className="w-full h-64 object-cover rounded-lg" />
                <p className="text-sm text-muted-foreground">{selectedPark.desc}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Entry & Fees</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm">{selectedPark.fees}</div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc pl-5 text-sm">
                        {selectedPark.activities?.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Best Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm">{selectedPark.bestTime}</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-2 text-sm">
                  <strong className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />Location</strong>
                  <div className="mt-1 text-muted-foreground">Map preview placeholder — integrate a map component (Leaflet/Google) here.</div>
                </div>

                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setSelectedPark(null)}>Close</Button>
                  <Button onClick={() => alert("Open booking flow or more info")}>Plan Visit</Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* LIGHTBOX */}
      <Dialog open={!!lightbox} onOpenChange={(open) => { if (!open) setLightbox(null); }}>
        <DialogContent>
          <div className="w-full h-[70vh] flex items-center justify-center">
            {lightbox && <img src={lightbox} alt="lightbox" className="w-full h-full object-contain" />}
          </div>
          <div className="flex justify-end mt-4">
            <Button variant="outline" onClick={() => setLightbox(null)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
