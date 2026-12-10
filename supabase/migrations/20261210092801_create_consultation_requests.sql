/*
# Create consultation_requests table

1. Purpose
- Stores requests from the agency website's "Get a Free Consultation" form and the general contact form, so the agency owner can follow up with potential customers.

2. New Tables
- `consultation_requests`
  - `id` (uuid, primary key)
  - `name` (text, required) - person submitting the request
  - `business_name` (text, optional)
  - `industry` (text, optional) - dental clinic, salon, etc.
  - `email` (text, required)
  - `phone` (text, optional)
  - `message` (text, required) - what the potential customer needs
  - `type` (text, required, default 'consultation') - 'consultation' or 'contact'
  - `status` (text, required, default 'new') - tracked by the agency owner
  - `created_at` (timestamp)

3. Security
- Row Level Security enabled.
- The website has no sign-in, so anon visitors may INSERT new requests only.
- SELECT is intentionally blocked for anon/authenticated so request data is not publicly readable; the agency owner will manage requests via the dashboard (later phase, using server-side access).

4. Notes
- This table intentionally receives data from the public website. Only INSERT is exposed to anon.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text,
  industry text,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  type text NOT NULL DEFAULT 'consultation' CHECK (type IN ('consultation', 'contact')),
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON consultation_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a request" ON consultation_requests;
CREATE POLICY "Anyone can submit a request"
ON consultation_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(message) BETWEEN 1 AND 5000
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
);