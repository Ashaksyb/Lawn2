-- Optional seed data for Castle Lawns.
-- Reviews start empty (one pending client review will be added by Jacob).
-- Availability starts on the 11th per the handoff; adjust the month/year.

insert into public.availability (day, status, note) values
  (date '2026-08-11', 'open', 'Initial availability'),
  (date '2026-08-12', 'open', null),
  (date '2026-08-13', 'open', null),
  (date '2026-08-14', 'blocked', 'Personal'),
  (date '2026-08-15', 'open', null),
  (date '2026-08-18', 'open', null),
  (date '2026-08-19', 'open', null),
  (date '2026-08-20', 'open', null)
on conflict (day) do nothing;

-- First published client review.
insert into public.reviews (author, location, rating, body, status) values
  ('George Dobrowitsky', 'Birmingham Farms', 5,
   'We had a major weeding job and they took care of it at a reasonable price.',
   'published');
