CREATE TABLE public.contact_enquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  phone TEXT NOT NULL CHECK (char_length(phone) BETWEEN 1 AND 20),
  email TEXT CHECK (email IS NULL OR char_length(email) <= 255),
  enquiry_type TEXT NOT NULL DEFAULT 'visit' CHECK (enquiry_type IN ('visit','service','partner','career','other')),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 1000),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT ALL ON public.contact_enquiries TO service_role;

ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

CREATE INDEX contact_enquiries_created_at_idx ON public.contact_enquiries (created_at DESC);