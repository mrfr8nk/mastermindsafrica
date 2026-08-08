CREATE TYPE public.app_role AS ENUM ('admin','editor','user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins read all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

-- ============ SITE SETTINGS ============
CREATE TABLE public.site_settings (
  id integer PRIMARY KEY DEFAULT 1,
  brand_name text NOT NULL DEFAULT 'Masterminds Africa',
  statement text NOT NULL DEFAULT 'Where Great Minds Meet.',
  positioning text NOT NULL DEFAULT 'Think. Compete. Lead.',
  founded text NOT NULL DEFAULT '2024',
  email text NOT NULL DEFAULT 'hello@mastermindsafrica.org',
  phone text NOT NULL DEFAULT '',
  whatsapp text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  instagram text NOT NULL DEFAULT '',
  facebook text NOT NULL DEFAULT '',
  twitter text NOT NULL DEFAULT '',
  linkedin text NOT NULL DEFAULT '',
  youtube text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT site_settings_single_row CHECK (id = 1)
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Settings are public" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins update settings" ON public.site_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins insert settings" ON public.site_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER site_settings_updated BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
INSERT INTO public.site_settings (id, phone, whatsapp, address, city, country, instagram, facebook, twitter, linkedin, youtube)
VALUES (1, '+263 77 000 0000', '+263 77 000 0000', 'Masvingo', 'Masvingo', 'Zimbabwe', 'https://instagram.com/', 'https://facebook.com/', 'https://x.com/', 'https://linkedin.com/', 'https://youtube.com/');

-- ============ COMPETITIONS ============
CREATE TABLE public.competitions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  icon text NOT NULL DEFAULT 'Brain',
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  format text[] NOT NULL DEFAULT '{}',
  skills text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.competitions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.competitions TO authenticated;
GRANT ALL ON public.competitions TO service_role;
ALTER TABLE public.competitions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published competitions are public" ON public.competitions FOR SELECT USING (published OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage competitions" ON public.competitions FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER competitions_updated BEFORE UPDATE ON public.competitions FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.competitions (slug,name,icon,tagline,description,format,skills,sort_order) VALUES
('debate','Debate','MessagesSquare','Argue with evidence, listen with intent.','Challenge ideas, construct powerful arguments and learn to engage with different perspectives.','{"Team rounds","Motions released in advance","Adjudicated panels"}','{"Critical thinking","Research","Rebuttal","Teamwork"}',1),
('public-speaking','Public Speaking','Mic','Presence is a skill. Practice it here.','Develop confidence, presence and the ability to communicate ideas with impact.','{"Prepared speech","Impromptu round","Audience Q&A"}','{"Delivery","Structure","Confidence","Persuasion"}',2),
('quiz','Quiz','Brain','Knowledge under pressure.','Knowledge, speed and critical thinking come together in the ultimate intellectual challenge.','{"Written qualifier","Buzzer rounds","Championship final"}','{"Recall","Speed","General knowledge","Composure"}',3),
('spelling-bee','Spelling Bee','BookOpen','Precision, letter by letter.','Master vocabulary, precision and confidence under pressure.','{"Word list stages","Oral rounds","Sudden death"}','{"Vocabulary","Etymology","Focus","Nerve"}',4),
('poetry','Poetry','PenLine','Language as performance.','Give ideas a voice through creativity, language and expression.','{"Original composition","Spoken word performance","Themed finals"}','{"Creativity","Voice","Interpretation","Stagecraft"}',5),
('moot-court','Moot Court','Scale','Advocacy, structured and sharp.','Develop legal reasoning, advocacy and structured argument.','{"Case brief","Oral submissions","Bench questioning"}','{"Legal reasoning","Advocacy","Analysis","Poise"}',6);

-- ============ EVENTS ============
CREATE TABLE public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  month text NOT NULL DEFAULT '',
  day text NOT NULL DEFAULT '',
  year text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  country text NOT NULL DEFAULT '',
  competition text NOT NULL DEFAULT 'quiz',
  competition_label text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Coming Soon',
  summary text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.events TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.events TO authenticated;
GRANT ALL ON public.events TO service_role;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published events are public" ON public.events FOR SELECT USING (published OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage events" ON public.events FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER events_updated BEFORE UPDATE ON public.events FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.events (slug,title,month,day,year,city,country,competition,competition_label,status,summary,sort_order) VALUES
('masterminds-quiz-harare','Masterminds Quiz','AUG','24','2026','Harare','Zimbabwe','quiz','Quiz','Registration Open','An open qualifying round for schools entering the quiz pathway.',1),
('debate-open-round','Debate Open Round','SEP','12','2026','Bulawayo','Zimbabwe','debate','Debate','Registration Open','Team debate rounds with adjudicator feedback for every speaker.',2),
('speak-up-showcase','Speak Up Showcase','OCT','03','2026','Gaborone','Botswana','public-speaking','Speaking','Coming Soon','Prepared and impromptu speaking on a single competitive stage.',3),
('spelling-bee-qualifier','Spelling Bee Qualifier','OCT','18','2026','Lusaka','Zambia','spelling-bee','Spelling','Coming Soon','Staged word lists leading into the regional oral rounds.',4),
('poetry-night','Poetry & Spoken Word','NOV','07','2026','Harare','Zimbabwe','poetry','Poetry','Coming Soon','Original composition and performance judged on voice and craft.',5),
('moot-court-invitational','Moot Court Invitational','NOV','21','2026','Johannesburg','South Africa','moot-court','Moot Court','Coming Soon','A released case brief, oral submissions and questions from the bench.',6);

-- ============ NEWS ============
CREATE TABLE public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  category text NOT NULL DEFAULT 'Feature',
  date_label text NOT NULL DEFAULT 'Coming soon',
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  reading_time text NOT NULL DEFAULT '3 min read',
  cover_url text,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.news TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.news TO authenticated;
GRANT ALL ON public.news TO service_role;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published news is public" ON public.news FOR SELECT USING (published OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage news" ON public.news FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER news_updated BEFORE UPDATE ON public.news FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.news (slug,title,category,date_label,excerpt,reading_time,sort_order) VALUES
('the-journey-to-the-stage','The Journey to the Stage','Feature','Coming soon','Behind the preparation, pressure and performance.','4 min read',1),
('meet-the-champions','Meet the Champions','Community','Coming soon','Celebrating the students who challenged themselves.','3 min read',2),
('inside-masterminds','Inside Masterminds','Inside','Coming soon','Stories from the people building the movement.','5 min read',3);

-- ============ GALLERY ============
CREATE TABLE public.gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  caption text NOT NULL DEFAULT '',
  alt_text text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.gallery_images TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gallery_images TO authenticated;
GRANT ALL ON public.gallery_images TO service_role;
ALTER TABLE public.gallery_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published gallery is public" ON public.gallery_images FOR SELECT USING (published OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage gallery" ON public.gallery_images FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- ============ RESULTS ============
CREATE TABLE public.results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL DEFAULT 'schools',
  rank integer NOT NULL DEFAULT 1,
  name text NOT NULL,
  detail text NOT NULL DEFAULT '',
  competition text NOT NULL DEFAULT '',
  points integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.results TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.results TO authenticated;
GRANT ALL ON public.results TO service_role;
ALTER TABLE public.results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Results are public" ON public.results FOR SELECT USING (true);
CREATE POLICY "Admins manage results" ON public.results FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER results_updated BEFORE UPDATE ON public.results FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.results (category,rank,name,detail,competition,points) VALUES
('schools',1,'School Name','Harare, Zimbabwe','Quiz',940),
('schools',2,'School Name','Bulawayo, Zimbabwe','Debate',875),
('schools',3,'School Name','Gaborone, Botswana','Speaking',820),
('schools',4,'School Name','Lusaka, Zambia','Quiz',790),
('schools',5,'School Name','Windhoek, Namibia','Spelling',750),
('teams',1,'Team Name','School Name','Debate',610),
('teams',2,'Team Name','School Name','Debate',585),
('teams',3,'Team Name','School Name','Moot Court',540),
('teams',4,'Team Name','School Name','Quiz',512),
('teams',5,'Team Name','School Name','Quiz',498),
('participants',1,'Participant Name','School Name','Speaking',430),
('participants',2,'Participant Name','School Name','Poetry',412),
('participants',3,'Participant Name','School Name','Quiz',396),
('participants',4,'Participant Name','School Name','Spelling',370),
('participants',5,'Participant Name','School Name','Debate',355);

-- ============ REGISTRATIONS ============
CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  school_name text NOT NULL,
  country text NOT NULL DEFAULT '',
  city text NOT NULL DEFAULT '',
  school_type text NOT NULL DEFAULT '',
  contact_person text NOT NULL DEFAULT '',
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  competition_interest text NOT NULL DEFAULT '',
  number_of_students text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  handled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.registrations TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.registrations TO authenticated;
GRANT ALL ON public.registrations TO service_role;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can register" ON public.registrations FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins read registrations" ON public.registrations FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update registrations" ON public.registrations FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete registrations" ON public.registrations FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- ============ CONTACT MESSAGES ============
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  handled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a message" ON public.contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins read messages" ON public.contact_messages FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update messages" ON public.contact_messages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete messages" ON public.contact_messages FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));