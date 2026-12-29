-- 公開キー（anon key）による直接アクセスを制限する。
-- 書き込みとスキャン履歴の参照は、サーバーの service role key 経由でのみ行う。
-- 注意: scan_logs を service role で読む API をデプロイしてから実行すること。
alter table public.users enable row level security;
alter table public.booths enable row level security;
alter table public.scan_logs enable row level security;

-- 既存ポリシーが残っていると公開されたままになるため、いったんすべて外す
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('users', 'booths', 'scan_logs')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

create policy "booths are readable by everyone"
  on public.booths for select
  to anon, authenticated
  using (true);
