CREATE TABLE public.purchase_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  instrument_slug text NOT NULL,
  instrument_name text NOT NULL,
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX purchase_requests_created_at_idx ON public.purchase_requests (created_at DESC);
GRANT ALL ON public.purchase_requests TO service_role;
ALTER TABLE public.purchase_requests ENABLE ROW LEVEL SECURITY;