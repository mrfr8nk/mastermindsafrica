REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, public;

DROP POLICY IF EXISTS "Published competitions are public" ON public.competitions;
CREATE POLICY "Published competitions are public" ON public.competitions FOR SELECT TO anon, authenticated USING (published);

DROP POLICY IF EXISTS "Published events are public" ON public.events;
CREATE POLICY "Published events are public" ON public.events FOR SELECT TO anon, authenticated USING (published);

DROP POLICY IF EXISTS "Published news is public" ON public.news;
CREATE POLICY "Published news is public" ON public.news FOR SELECT TO anon, authenticated USING (published);

DROP POLICY IF EXISTS "Published gallery is public" ON public.gallery_images;
CREATE POLICY "Published gallery is public" ON public.gallery_images FOR SELECT TO anon, authenticated USING (published);