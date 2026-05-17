
# LUNA Inmobiliaria

Plataforma SaaS inmobiliaria enfocada en Venezuela.

## Configuración inicial

1. Copiar `.env.example` a `.env`
2. Configurar `DATABASE_URL` con Neon Database
3. Agregar `AUTH_SECRET`, `NEXTAUTH_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM` y `BLOB_READ_WRITE_TOKEN`
4. Instalar dependencias: `npm install`
5. Generar cliente Prisma: `npm run prisma:generate`
6. Ejecutar migración: `npm run prisma:migrate -- --name init`
7. Ejecutar seed: `npm run db:seed`
8. Iniciar desarrollo: `npm run dev`

## Neon Database

Usa Neon como proveedor PostgreSQL. La conexión debe estar en `.env`:

```env
DATABASE_URL=postgresql://<user>:<password>@<host>/<database>?schema=public
```

## Prisma

Comandos disponibles:

- `npm run prisma:generate`
- `npm run prisma:migrate -- --name init`
- `npm run prisma:studio`
- `npm run db:seed`

## Credenciales demo

- ROOT: `root@luna.com` / `Admin12345!`
- OWNER: `propietario@luna.com` / `Owner12345!`
- CLIENT: `cliente@luna.com` / `Client12345!`
- AGENT: `agente@luna.com` / `Agent12345!`

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL / Neon Database
- Auth.js / NextAuth
- Vercel Blob
- Resend
- Zod
- React Hook Form
- bcrypt
- lucide-react
- clsx
- tailwind-merge
