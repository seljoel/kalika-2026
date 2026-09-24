-- 1. DEPARTMENTS
CREATE TABLE public.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    short_name TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. EVENTS
CREATE TYPE event_type AS ENUM ('individual', 'group');
CREATE TYPE event_status AS ENUM ('upcoming', 'ongoing', 'results_pending', 'results_published');

CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type event_type NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    venue TEXT NOT NULL,
    coordinator_name TEXT,
    coordinator_contact TEXT,
    guidelines_url TEXT,
    spot_registration_available BOOLEAN DEFAULT FALSE,
    status event_status DEFAULT 'upcoming',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. RESULTS
CREATE TABLE public.results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE,
    position INT CHECK (position IN (1, 2, 3)),
    student_name TEXT, -- Nullable for group events
    year TEXT,         -- Nullable for group events
    department_id UUID REFERENCES public.departments(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_event_position UNIQUE(event_id, position)
);

-- 4. ANNOUNCEMENTS
CREATE TABLE public.announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    priority TEXT DEFAULT 'normal',
    is_pinned BOOLEAN DEFAULT FALSE,
    is_published BOOLEAN DEFAULT TRUE,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PROFILES (Admins)
CREATE TYPE user_role AS ENUM ('admin', 'super_admin');

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role user_role DEFAULT 'admin',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. DYNAMIC LEADERBOARD VIEW (Prevents Point Duplication)
CREATE OR REPLACE VIEW public.leaderboard_summary AS
SELECT 
    d.id AS department_id,
    d.name AS department_name,
    d.short_name,
    COALESCE(SUM(
        CASE 
            WHEN e.type = 'individual' AND r.position = 1 THEN 5
            WHEN e.type = 'individual' AND r.position = 2 THEN 3
            WHEN e.type = 'individual' AND r.position = 3 THEN 1
            WHEN e.type = 'group' AND r.position = 1 THEN 10
            WHEN e.type = 'group' AND r.position = 2 THEN 5
            WHEN e.type = 'group' AND r.position = 3 THEN 3
            ELSE 0
        END
    ), 0) AS total_points,
    COALESCE(SUM(
        CASE 
            WHEN e.type = 'individual' AND r.position = 1 THEN 5
            WHEN e.type = 'individual' AND r.position = 2 THEN 3
            WHEN e.type = 'individual' AND r.position = 3 THEN 1
            ELSE 0
        END
    ), 0) AS individual_points,
    COALESCE(SUM(
        CASE 
            WHEN e.type = 'group' AND r.position = 1 THEN 10
            WHEN e.type = 'group' AND r.position = 2 THEN 5
            WHEN e.type = 'group' AND r.position = 3 THEN 3
            ELSE 0
        END
    ), 0) AS group_points
FROM public.departments d
LEFT JOIN public.results r ON d.id = r.department_id
LEFT JOIN public.events e ON r.event_id = e.id AND e.status = 'results_published'
GROUP BY d.id, d.name, d.short_name
ORDER BY total_points DESC;

-- 7. ENABLE ROW LEVEL SECURITY
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Public Read Access" ON public.departments FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON public.events FOR SELECT USING (true);
CREATE POLICY "Public Read Results" ON public.results FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.events WHERE id = results.event_id AND status = 'results_published')
);
CREATE POLICY "Public Read Announcements" ON public.announcements FOR SELECT USING (is_published = true);

-- Admin Modify Policies
CREATE POLICY "Admin All Access Events" ON public.events FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid())
);
CREATE POLICY "Admin All Access Results" ON public.results FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid())
);
CREATE POLICY "Admin All Access Announcements" ON public.announcements FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid())
);
CREATE POLICY "Super Admin Access Profiles" ON public.profiles FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'super_admin')
);