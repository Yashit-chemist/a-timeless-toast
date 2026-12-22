CREATE TABLE public.rsvp_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  contact text NOT NULL,
  guests integer NOT NULL DEFAULT 1,
  attending text NOT NULL,
  events text[] NOT NULL DEFAULT '{}',
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT rsvp_attending_valid CHECK (attending IN ('yes','no','maybe')),
  CONSTRAINT rsvp_guests_range CHECK (guests BETWEEN 0 AND 20)
);
GRANT ALL ON public.rsvp_responses TO service_role;
ALTER TABLE public.rsvp_responses ENABLE ROW LEVEL SECURITY;
CREATE INDEX rsvp_responses_created_at_idx ON public.rsvp_responses (created_at DESC);