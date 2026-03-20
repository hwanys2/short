-- Run after importing converted MySQL data (users first, then urls).

ALTER TABLE public.urls
  ADD CONSTRAINT urls_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES public.users (id) ON DELETE SET NULL;

SELECT setval(pg_get_serial_sequence('public.users', 'id'), (SELECT COALESCE(MAX(id), 1) FROM public.users));
SELECT setval(pg_get_serial_sequence('public.urls', 'id'), (SELECT COALESCE(MAX(id), 1) FROM public.urls));
