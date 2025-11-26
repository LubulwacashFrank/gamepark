-- Create parks table
CREATE TABLE public.parks (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  entry_fee DECIMAL(10,2) NOT NULL DEFAULT 0,
  rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create animals table
CREATE TABLE public.animals (
  id BIGSERIAL PRIMARY KEY,
  species TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  park_id BIGINT NOT NULL REFERENCES public.parks(id) ON DELETE CASCADE,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create tourists table
CREATE TABLE public.tourists (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  nationality TEXT NOT NULL,
  contact TEXT NOT NULL,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE public.bookings (
  id BIGSERIAL PRIMARY KEY,
  tourist_id BIGINT NOT NULL REFERENCES public.tourists(id) ON DELETE CASCADE,
  park_id BIGINT NOT NULL REFERENCES public.parks(id) ON DELETE CASCADE,
  visit_date DATE NOT NULL,
  number_of_people INTEGER NOT NULL DEFAULT 1 CHECK (number_of_people > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  total_amount DECIMAL(10,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create guides table
CREATE TABLE public.guides (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  experience INTEGER NOT NULL DEFAULT 0 CHECK (experience >= 0),
  park_id BIGINT NOT NULL REFERENCES public.parks(id) ON DELETE CASCADE,
  specialization TEXT,
  contact TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.parks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.animals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tourists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;

-- Create public access policies (for presentation purposes - all data is readable and writable)
CREATE POLICY "Public can view parks" ON public.parks FOR SELECT USING (true);
CREATE POLICY "Public can insert parks" ON public.parks FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update parks" ON public.parks FOR UPDATE USING (true);
CREATE POLICY "Public can delete parks" ON public.parks FOR DELETE USING (true);

CREATE POLICY "Public can view animals" ON public.animals FOR SELECT USING (true);
CREATE POLICY "Public can insert animals" ON public.animals FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update animals" ON public.animals FOR UPDATE USING (true);
CREATE POLICY "Public can delete animals" ON public.animals FOR DELETE USING (true);

CREATE POLICY "Public can view tourists" ON public.tourists FOR SELECT USING (true);
CREATE POLICY "Public can insert tourists" ON public.tourists FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update tourists" ON public.tourists FOR UPDATE USING (true);
CREATE POLICY "Public can delete tourists" ON public.tourists FOR DELETE USING (true);

CREATE POLICY "Public can view bookings" ON public.bookings FOR SELECT USING (true);
CREATE POLICY "Public can insert bookings" ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update bookings" ON public.bookings FOR UPDATE USING (true);
CREATE POLICY "Public can delete bookings" ON public.bookings FOR DELETE USING (true);

CREATE POLICY "Public can view guides" ON public.guides FOR SELECT USING (true);
CREATE POLICY "Public can insert guides" ON public.guides FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update guides" ON public.guides FOR UPDATE USING (true);
CREATE POLICY "Public can delete guides" ON public.guides FOR DELETE USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_parks_updated_at BEFORE UPDATE ON public.parks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_animals_updated_at BEFORE UPDATE ON public.animals
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_tourists_updated_at BEFORE UPDATE ON public.tourists
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_guides_updated_at BEFORE UPDATE ON public.guides
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data for demonstration
INSERT INTO public.parks (id, name, location, entry_fee, rating, description) VALUES
  (1, 'Queen Elizabeth National Park', 'Western Uganda', 40000, 4.6, 'Famous for tree-climbing lions and diverse wildlife'),
  (2, 'Murchison Falls National Park', 'Northern Uganda', 50000, 4.8, 'Home to the spectacular Murchison Falls and abundant wildlife'),
  (3, 'Kidepo Valley National Park', 'North Eastern Uganda', 60000, 4.9, 'Remote and pristine wilderness with stunning landscapes');
  (4, 'Ngahinga National park', 'North north', 80000, 4.9, 'Remote and pristine wilderness with stunning landscapes');

INSERT INTO public.animals (species, count, park_id, description) VALUES
  ('Lions', 95, 1, 'Iconic big cats known for tree-climbing behavior'),
  ('Elephants', 120, 1, 'Large herds roaming the savanna'),
  ('Buffaloes', 200, 1, 'Massive herds grazing the plains'),
  ('Giraffes', 80, 2, 'Graceful giants browsing acacia trees'),
  ('Hippos', 150, 2, 'Large pods along the Nile River'),
  ('Crocodiles', 100, 2, 'Ancient predators basking on riverbanks'),
  ('Cheetahs', 45, 3, 'Fastest land animals on earth'),
  ('Zebras', 180, 3, 'Distinctive striped grazers'),
  ('Leopards', 60, 3, 'Elusive spotted cats');

INSERT INTO public.tourists (name, nationality, contact, email) VALUES
  ('Akshay Patel', 'Indian', '0700001111', 'akshay@example.com'),
  ('Sarah Johnson', 'American', '0700002222', 'sarah@example.com'),
  ('David Omondi', 'Kenyan', '0700003333', 'david@example.com');

INSERT INTO public.guides (name, experience, park_id, specialization, contact) VALUES
  ('Robert Mwesige', 5, 1, 'Wildlife Photography', '0750001111'),
  ('Grace Nakato', 8, 2, 'Bird Watching', '0750002222'),
  ('John Okello', 3, 3, 'Big Cat Tracking', '0750003333');