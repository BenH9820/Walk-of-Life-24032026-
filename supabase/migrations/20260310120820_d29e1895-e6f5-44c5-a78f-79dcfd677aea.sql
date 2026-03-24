ALTER TABLE public.master_contacts ADD COLUMN email_opt_out boolean NOT NULL DEFAULT false;
ALTER TABLE public.international_donors ADD COLUMN email_opt_out boolean NOT NULL DEFAULT false;