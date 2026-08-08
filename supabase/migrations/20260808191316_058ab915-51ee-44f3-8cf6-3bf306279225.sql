DROP POLICY "Published competitions are public" ON public.competitions;
CREATE POLICY "Published competitions are public" ON public.competitions FOR SELECT USING (published OR (auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin')));
DROP POLICY "Published events are public" ON public.events;
CREATE POLICY "Published events are public" ON public.events FOR SELECT USING (published OR (auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin')));
DROP POLICY "Published news is public" ON public.news;
CREATE POLICY "Published news is public" ON public.news FOR SELECT USING (published OR (auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin')));
DROP POLICY "Published gallery is public" ON public.gallery_images;
CREATE POLICY "Published gallery is public" ON public.gallery_images FOR SELECT USING (published OR (auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin')));