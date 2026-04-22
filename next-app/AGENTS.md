<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# next-app — contexte du projet

**Next.js 16.2.4 / React 19.2.4, App Router.** Points critiques confirmés via les docs locales :

- `params` et `searchParams` sont des **Promises** dans pages, layouts et Route Handlers — toujours `await`.
- Server Actions : fichiers ou fonctions avec `"use server"` en première ligne.
- `revalidatePath` depuis `next/cache`, `redirect`/`notFound` depuis `next/navigation`.

## Architecture

- **Source serveur** : `data/db.json` (copie du `db.json` du labo #3). Accès centralisé dans `src/lib/store.ts` (`import "server-only"`) — ne jamais importer côté client.
- **Route Handlers** :
  - `src/app/api/publications/route.ts` — `GET` liste, `POST` crée
  - `src/app/api/publications/[id]/route.ts` — `GET` / `PUT` / `DELETE`
  - `src/app/api/publications/[id]/commentaires/route.ts` — `GET` commentaires
  - `src/app/api/commentaires/route.ts` — `POST` commentaire
- **Server Action** : `src/app/publications/ajouter/actions.ts` → `ajouterPublication(prevState, formData)`. Consommée via `useActionState` dans `AjoutPublicationForm` (modal de confirmation avant le call).
- **Client API** : `src/lib/apiClient.ts` enveloppe `fetch` pour les mutations côté navigateur et **écrit systématiquement dans IndexedDB** via `src/lib/indexeddb.ts`. En cas d'échec de lecture réseau, fallback sur le cache IndexedDB.
- **IndexedDB (Dexie)** : base `cepi-blog`, stores `publications` et `commentaires`. Accès uniquement dans du code `"use client"`.
- **Bootstrap** : CSS importé dans `layout.tsx`, JS chargé via `src/components/BootstrapClient.tsx` (import dynamique client-only).

## Commandes

```
npm run dev                    # Next.js dev server (port 3000)
npm run build                  # build + type-check
npm run cypress:component      # Cypress mode composant (UI)
npm run cypress:run:component  # en headless
```

## Conventions

- UI en français (Québec).
- Attributs `data-cy="…"` utilisés par les tests Cypress — ne pas retirer en refactor.
- Pas de Tailwind — Bootstrap 5 + `src/app/globals.css` (variables CSS de la palette Colorhunt).
- `turbopack.root` est forcé dans `next.config.ts` parce que le repo parent contient un ancien `package-lock.json` qui fait croire à Turbopack que la racine du workspace est plus haute.
