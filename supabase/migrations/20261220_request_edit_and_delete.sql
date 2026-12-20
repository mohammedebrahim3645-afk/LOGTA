-- LOGTA: allow a customer to edit the same request for 10 minutes.
-- Run this migration in Supabase SQL Editor after deploying the matching app code.

alter table public.requests
  add column if not exists edit_token_hash text,
  add column if not exists editable_until timestamptz;

create or replace function public.update_request_with_token(
  p_id uuid,
  p_token text,
  p_data jsonb
)
returns boolean
language plpgsql
security definer
set search_path = public, extensions, pg_temp
as $$
begin
  if p_data is null or jsonb_typeof(p_data) <> 'object' then
    return false;
  end if;

  update public.requests
  set data = p_data
  where id = p_id
    and edit_token_hash = encode(extensions.digest(p_token, 'sha256'), 'hex')
    and editable_until is not null
    and editable_until >= now();

  return found;
end;
$$;

revoke all on function public.update_request_with_token(uuid, text, jsonb) from public;
grant execute on function public.update_request_with_token(uuid, text, jsonb) to anon, authenticated;

-- Admin-only deletion, matching the email restriction used by the dashboard.
grant delete on public.requests to authenticated;
drop policy if exists "Only LOGTA admin can delete requests" on public.requests;
create policy "Only LOGTA admin can delete requests"
on public.requests for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'me6515950@gmail.com');
