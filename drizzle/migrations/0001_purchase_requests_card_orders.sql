ALTER TABLE public.purchase_requests
  ADD COLUMN payment_method text NOT NULL DEFAULT 'request',
  ADD COLUMN delivery_address text;