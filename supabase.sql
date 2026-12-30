-- Desafío Tolkien: tablas y funciones para Supabase.
-- Pegar todo en SQL Editor y ejecutar. Se puede ejecutar más de una vez sin perder datos.

create table if not exists public.partidas (
  id       uuid primary key,
  jugador  uuid not null,               -- identificador anónimo del navegador
  desafio  text not null,
  nivel    text not null check (nivel in ('nazgul', 'sauron', 'morgoth', 'frodo')),
  puntaje  smallint not null,
  total    smallint not null,
  creada   timestamptz not null default now()
);
create index if not exists partidas_jugador on public.partidas (jugador, creada);
create index if not exists partidas_creada on public.partidas (creada);

create table if not exists public.respuestas (
  partida  uuid not null references public.partidas (id) on delete cascade,
  orden    smallint not null,
  pregunta text not null,               -- libro y número, por ejemplo 'el-hobbit:12'
  acierto  boolean not null,
  primary key (partida, orden)
);

-- Seudónimos para elegir. Cada uno es de un solo jugador, y cada jugador tiene uno solo.
-- Para sumar más, agregarlos a la lista y ejecutar de nuevo. Los que ya están tomados no cambian.
create table if not exists public.seudonimos (
  nombre   text primary key,
  jugador  uuid unique,                 -- vacío: está libre
  elegido  timestamptz
);
insert into public.seudonimos (nombre) values
  ('Trancos'), ('Peregrino Gris'), ('Capa Gris'), ('Jinete del Barril'), ('Portador del Anillo'),
  ('Amigo de los Elfos'), ('Saqueador Experto'), ('Elessar'), ('Telcontar'), ('Thorongil'),
  ('Estel'), ('Dernhelm'), ('El Dúnadan'), ('Dama Blanca de Rohan'), ('Escudo de Roble'),
  ('Pie de Hierro'), ('Hoja Verde'), ('Bárbol'), ('Ramaviva'), ('Fimbrethil'),
  ('Baya de Oro'), ('Tom Bombadil'), ('Radagast'), ('Alatar'), ('Pallando'),
  ('Glorfindel'), ('Erestor'), ('Haldir'), ('Gildor'), ('Halbarad'),
  ('Beregond'), ('Bergil'), ('Imrahil'), ('Erkenbrand'), ('Háma'),
  ('Gamelin'), ('Théodred'), ('Éothain'), ('Elfhelm'), ('Ghân-buri-Ghân'),
  ('Ioreth'), ('Cebadilla Mantecona'), ('Viejo Hombre-Sauce'), ('Gordo Bolger'), ('Granjero Maggot'),
  ('Tío Gamyi'), ('Rosita Coto'), ('Lobelia'), ('Viejo Tuk'), ('Toro Bramador'),
  ('Belladonna Tuk'), ('Sombragrís'), ('Bill el Poni'), ('Gwaihir'), ('Landroval'),
  ('Meneldor'), ('Crinblanca'), ('Asfaloth'), ('Hasufel'), ('Arod'),
  ('Huan'), ('Carcharoth'), ('Roäc'), ('Thorondor'), ('Beren el Manco'),
  ('Lúthien'), ('Tinúviel'), ('Fingolfin'), ('Finrod'), ('Turgon'),
  ('Tuor'), ('Idril'), ('Eärendil'), ('Elwing'), ('Maedhros'),
  ('Maglor'), ('Haleth'), ('Beleg'), ('Mablung'), ('Turambar'),
  ('Mormegil'), ('Húrin'), ('Huor'), ('Morwen'), ('Nienor'),
  ('Círdan'), ('Daeron'), ('Ecthelion'), ('Gwindor'), ('Bëor'),
  ('Hador'), ('Thingol'), ('Melian'), ('Voronwë'), ('Olwë'),
  ('Ingwë'), ('Finwë'), ('Míriel'), ('Nerdanel'), ('Fëanor'),
  ('Elendil'), ('Isildur'), ('Anárion'), ('Elros'), ('Amandil'),
  ('Tar-Palantir'), ('Celebrimbor'), ('Gil-galad'), ('Celeborn'), ('Galadriel'),
  ('Manwë'), ('Varda'), ('Ulmo'), ('Yavanna'), ('Aulë'),
  ('Mandos'), ('Nienna'), ('Estë'), ('Oromë'), ('Vána'),
  ('Tulkas'), ('Nessa'), ('Ossë'), ('Uinen'), ('Ilmarë'),
  ('Eönwë'), ('Arien'), ('Tilion'), ('Olórin'), ('Mithrandir'),
  ('Beorn'), ('Bardo'), ('Girion'), ('Dwalin'), ('Balin'),
  ('Kíli'), ('Fíli'), ('Dori'), ('Nori'), ('Ori'),
  ('Óin'), ('Glóin'), ('Bifur'), ('Bofur'), ('Bombur'),
  ('Thorin'), ('Dáin'), ('Señor de Moria'), ('Thrór'), ('Durin'),
  ('Elrond'), ('Arwen'), ('Éowyn'), ('Éomer'), ('Théoden'),
  ('Faramir'), ('Boromir'), ('Denethor'), ('Legolas'), ('Gimli'),
  ('Meriadoc'), ('Peregrin'), ('Samsagaz'), ('Frodo Bolsón'), ('Bilbo Bolsón'),
  ('Señor Sotomonte'), ('Sméagol'), ('Smaug'), ('Glaurung'), ('Ancalagon'),
  ('Ungoliant'), ('Ella-Laraña'), ('Gothmog'), ('Zarquino'), ('Saruman'),
  ('Bill Helechal'), ('Lengua de Serpiente'), ('Viejo Zorzal'), ('Viajero de Bree'), ('Guardián del Puente'),
  ('Niggle'), ('Parish'), ('Alf el Aprendiz'), ('Estrella en la Frente'), ('Maestro Nokes'),
  ('Egidio de Ham'), ('Garm'), ('Galatea'), ('Crisófilax'), ('Señor Bliss'),
  ('Nob de Bree'), ('Montero de Lórien'), ('Hija del Río'), ('Trotter'), ('Montaraz del Norte'),
  ('Guardia de la Ciudadela'), ('Jinete de la Marca'), ('Vigía de Amon Sûl'), ('Hobbit de la Comarca'), ('Enano de Erebor')
on conflict (nombre) do nothing;

-- Quién puede ver el panel
create table if not exists public.administradores (
  usuario uuid primary key references auth.users (id) on delete cascade
);

-- Nadie lee ni escribe las tablas directamente desde la web: todo pasa por las funciones de abajo.
alter table public.partidas enable row level security;
alter table public.respuestas enable row level security;
alter table public.administradores enable row level security;
alter table public.seudonimos enable row level security;
revoke all on public.partidas, public.respuestas, public.administradores, public.seudonimos from public, anon, authenticated;

-- El juego guarda una partida terminada. El puntaje se calcula acá, a partir de las respuestas.
create or replace function public.guardar_partida(
  p_id uuid, p_jugador uuid, p_desafio text, p_nivel text, p_respuestas jsonb
) returns void
language plpgsql security definer set search_path = '' as $$
declare
  largo int;
begin
  if p_id is null or p_jugador is null or p_nivel is null or p_desafio is null
     or p_nivel not in ('nazgul', 'sauron', 'morgoth', 'frodo')
     or p_desafio not in ('el-hobbit', 'la-comunidad-del-anillo', 'las-dos-torres', 'el-retorno-del-rey',
       'silmarillion-1', 'silmarillion-2', 'silmarillion-3', 'silmarillion-4', 'obras-menores', 'biografia',
       'gran-anillos', 'gran-silmarillion', 'gran-hobbit-anillos', 'gran-mayores', 'gran-varas')
     or jsonb_typeof(p_respuestas) is distinct from 'array' then
    raise exception 'partida inválida' using errcode = '22023';
  end if;

  largo := case when p_desafio like 'gran-%' then 15 else 10 end;
  if jsonb_array_length(p_respuestas) <> largo
     or exists (select 1 from jsonb_array_elements(p_respuestas) r
                where coalesce(r->>'q', '') !~ '^[a-z0-9-]{3,40}:[0-9]{1,3}$'
                   or jsonb_typeof(r->'ok') is distinct from 'boolean')
     or (select count(distinct r->>'q') from jsonb_array_elements(p_respuestas) r) <> largo then
    raise exception 'respuestas inválidas' using errcode = '22023';
  end if;

  -- Si se cortó la conexión, el juego reintenta con el mismo id: no se duplica
  if exists (select 1 from public.partidas where id = p_id) then return; end if;

  if (select count(*) from public.partidas
      where jugador = p_jugador and creada > now() - interval '1 day') >= 300 then
    raise exception 'demasiadas partidas en un día' using errcode = '22023';
  end if;

  insert into public.partidas (id, jugador, desafio, nivel, puntaje, total)
  values (p_id, p_jugador, p_desafio, p_nivel,
          (select count(*) from jsonb_array_elements(p_respuestas) r where (r->>'ok')::boolean), largo)
  on conflict (id) do nothing;
  if not found then return; end if;

  insert into public.respuestas (partida, orden, pregunta, acierto)
  select p_id, t.n, t.r->>'q', (t.r->>'ok')::boolean
  from jsonb_array_elements(p_respuestas) with ordinality as t(r, n);
end $$;

-- Hasta 8 seudónimos libres al azar. Los de p_excluir, que se acaban de mostrar, quedan para lo último.
create or replace function public.seudonimos_libres(p_excluir text[] default '{}') returns setof text
language sql volatile security definer set search_path = '' as $$
  select nombre from public.seudonimos where jugador is null
  order by nombre = any(coalesce(p_excluir, '{}')), random() limit 8
$$;

-- Toma un seudónimo y suelta el anterior, si había. Devuelve el nombre, o nada si otra persona lo tomó antes.
-- Solo para quien ya guardó una partida, así no se pueden acaparar los nombres sin jugar.
create or replace function public.elegir_seudonimo(p_jugador uuid, p_nombre text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  duenio uuid;
begin
  if not exists (select 1 from public.partidas where jugador = p_jugador) then
    raise exception 'primero hay que terminar una partida' using errcode = '22023';
  end if;
  -- El bloqueo hace que, si dos personas eligen el mismo a la vez, la segunda espere y lo vea tomado
  select jugador into duenio from public.seudonimos where nombre = p_nombre for update;
  if not found then return null; end if;
  if duenio = p_jugador then return p_nombre; end if;
  if duenio is not null then return null; end if;
  update public.seudonimos set jugador = null, elegido = null where jugador = p_jugador;
  update public.seudonimos set jugador = p_jugador, elegido = now() where nombre = p_nombre;
  return p_nombre;
end $$;

-- Resumen para panel.html. Solo responde a los administradores.
create or replace function public.panel(p_dias int default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  desde timestamptz := case when p_dias is null then '-infinity'::timestamptz
                            else now() - make_interval(days => p_dias) end;
begin
  if not exists (select 1 from public.administradores where usuario = auth.uid()) then
    raise exception 'sin permiso' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'partidas', (select count(*) from public.partidas where creada >= desde),
    'jugadores', (select count(distinct jugador) from public.partidas where creada >= desde),
    'aciertos', (select sum(puntaje) from public.partidas where creada >= desde),
    'preguntas', (select sum(total) from public.partidas where creada >= desde),
    'dias', (select coalesce(jsonb_agg(x order by x.dia), '[]') from (
        select (creada at time zone 'America/Montevideo')::date as dia, count(*) as partidas, count(distinct jugador) as jugadores
        from public.partidas where creada >= greatest(desde, now() - interval '30 days') group by 1) x),
    'desafios', (select coalesce(jsonb_agg(x order by x.partidas desc, x.desafio, x.nivel), '[]') from (
        select desafio, nivel, count(*) as partidas, round(100.0 * sum(puntaje) / sum(total)) as promedio
        from public.partidas where creada >= desde group by 1, 2) x),
    -- El +1 y el +2 evitan que una pregunta errada la única vez que salió encabece la lista
    'erradas', (select coalesce(jsonb_agg(x order by (x.errores + 1.0) / (x.veces + 2) desc, x.veces desc, x.pregunta), '[]') from (
        select r.pregunta, count(*) as veces, count(*) filter (where not r.acierto) as errores
        from public.respuestas r join public.partidas p on p.id = r.partida
        where p.creada >= desde group by 1 having bool_or(not r.acierto)
        order by (count(*) filter (where not r.acierto) + 1.0) / (count(*) + 2) desc, count(*) desc, r.pregunta limit 20) x),
    'ultimas', (select coalesce(jsonb_agg(x order by x.creada desc), '[]') from (
        select p.creada, coalesce(s.nombre, 'Anónimo ' || left(p.jugador::text, 4)) as jugador, p.desafio, p.nivel, p.puntaje, p.total
        from public.partidas p left join public.seudonimos s on s.jugador = p.jugador
        where p.creada >= desde order by p.creada desc limit 15) x),
    'porjugador', (select coalesce(jsonb_agg(x order by x.ultima desc), '[]') from (
        select coalesce(s.nombre, 'Anónimo ' || left(p.jugador::text, 4)) as jugador, count(*) as partidas,
               round(100.0 * sum(p.puntaje) / sum(p.total)) as promedio, max(p.creada) as ultima
        from public.partidas p left join public.seudonimos s on s.jugador = p.jugador
        where p.creada >= desde group by p.jugador, s.nombre order by max(p.creada) desc limit 50) x),
    'libres', (select count(*) from public.seudonimos where jugador is null)
  );
end $$;

revoke execute on function public.guardar_partida(uuid, uuid, text, text, jsonb) from public, anon, authenticated;
revoke execute on function public.panel(int) from public, anon, authenticated;
revoke execute on function public.seudonimos_libres(text[]) from public, anon, authenticated;
revoke execute on function public.elegir_seudonimo(uuid, text) from public, anon, authenticated;
grant execute on function public.guardar_partida(uuid, uuid, text, text, jsonb) to anon, authenticated;
grant execute on function public.seudonimos_libres(text[]) to anon, authenticated;
grant execute on function public.elegir_seudonimo(uuid, text) to anon, authenticated;
grant execute on function public.panel(int) to authenticated;
