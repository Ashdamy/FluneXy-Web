-- ============================================================
-- SUPABASE: proteccion de las tablas (RLS)
-- ============================================================
-- Supabase publica automaticamente las tablas del esquema public en una API
-- REST, que cualquiera con la clave publica ("anon") del proyecto puede usar.
-- FluneXy no usa esa API: el acceso a los datos es por el backend (Django).
--
-- Este script activa Row Level Security (RLS) en todas las tablas de public
-- SIN crear politicas. Asi la API publica no puede leer ni escribir nada, y
-- Django, que se conecta como dueno de las tablas, no se ve afectado.
--
-- Orden para crear la base de datos en un proyecto nuevo de Supabase:
--   1. bd/01_create_tables.sql
--   2. bd/supabase/01_rls.sql   (este archivo, antes de cargar datos)
--   3. bd/02_insert_data.sql
-- Se puede volver a ejecutar sin problema: activar RLS dos veces no cambia nada.

DO $$
DECLARE
    t RECORD;
BEGIN
    FOR t IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t.tablename);
    END LOOP;
END $$;

-- Verificacion: todas las tablas deben salir con rls_activo = true y 0 politicas.
SELECT c.relname AS tabla,
       c.relrowsecurity AS rls_activo,
       (SELECT COUNT(*) FROM pg_policies p
        WHERE p.schemaname = 'public' AND p.tablename = c.relname) AS politicas
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public' AND c.relkind = 'r'
ORDER BY 1;
