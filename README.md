# FluneXy

FluneXy es una plataforma web responsive para la gestion de finanzas personales.

Este repositorio contiene el frontend actual (HTML, CSS y JavaScript) y la
estructura inicial del backend (Django + Django REST Framework).

## Estructura general

```text
FluneXy-Web/
├── frontend/        interfaz web actual (HTML, CSS, JS y assets)
├── backend/         API REST (Django + DRF), estructura inicial
├── docs/            documentacion del proyecto
├── .gitignore
├── .env.example
├── README.md
└── requirements.txt
```

## Frontend

Construido actualmente con HTML, CSS y JavaScript. Contiene la landing
(`index.html`), las 74 paginas de los modulos en `pages/`, los estilos en
`assets/css/` y `components/`, y los recursos en `media/`.

Las rutas internas de los HTML son **relativas**, por lo que el frontend
funciona con cualquier raiz de servidor, y tambien abriendo un HTML
directamente con doble clic. Con Live Server (VS Code) basta con abrir
`frontend/index.html`; no hace falta configurar nada.

La migracion a **React + Vite + Bootstrap** esta prevista para una etapa
posterior; en esta etapa el frontend no fue migrado, y el unico cambio
aplicado fue pasar las rutas de absolutas a relativas.

## Backend

Python + Django + Django REST Framework, con autenticacion JWT prevista
(SimpleJWT). Los 17 modulos funcionales de FluneXy tienen su estructura base
creada en `backend/apps/`, sin logica implementada todavia.

Ver [backend/README.md](backend/README.md) para el detalle y la puesta en marcha.

## Base de datos

**PostgreSQL**, alojado en **Supabase** (PostgreSQL 17, region de Canada).
Supabase se usa solo como base de datos en la nube: el backend sigue siendo
Django, con su propia autenticacion JWT. SQLite no esta configurado ni se utiliza.

- La base de datos se creo con los scripts del repositorio, sin modificarlos:
  `bd/01_create_tables.sql`, `bd/supabase/01_rls.sql` y `bd/02_insert_data.sql`,
  en ese orden.
- `bd/supabase/01_rls.sql` activa RLS en todas las tablas para que la API publica
  de Supabase no exponga los datos.
- La conexion se lee desde variables de entorno (ver `backend/.env.example`). Con
  Supabase se usa la conexion "Session pooler" con SSL (`DB_SSLMODE=require`).
- La base de datos PostgreSQL local sigue funcionando como ejemplo; para usarla,
  basta con apuntar las variables de entorno a `localhost`.
- El plan gratuito de Supabase pausa el proyecto tras unos dias sin uso; se
  reactiva desde el panel de Supabase.

El acceso al proyecto de Supabase se pide al responsable del proyecto.

## Documentacion

En [docs/](docs/). La estructura real de carpetas esta documentada en
[docs/estructura-proyecto.md](docs/estructura-proyecto.md).

## Tecnologias

| Area | Tecnologia |
|---|---|
| Frontend actual | HTML, CSS, JavaScript |
| Frontend previsto | React + Vite + Bootstrap |
| Backend | Python, Django, Django REST Framework |
| Base de datos | PostgreSQL, alojado en Supabase |
| Autenticacion | JWT (SimpleJWT) |
| Asistente inteligente | LLM via OpenRouter (previsto) |
| Reportes PDF | ReportLab (previsto) |
| Reportes Excel | OpenPyXL (previsto) |
| Control de versiones | Git / GitHub |
