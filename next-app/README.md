# CEPI Blog — Laboratoire #4

SPA Next.js 16 / React 19 transformant le blog React-via-CDN du laboratoire #3. Utilise **Server Actions**, **Route Handlers** et **IndexedDB** (Dexie) pour la synchronisation hors-ligne.

## Installation

```bash
cd next-app
npm install
```

## Lancer l'application

```bash
npm run dev
```

Puis ouvrir <http://localhost:3000>.

## Scripts disponibles

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement (port 3000) |
| `npm run build` | Build de production + vérification TypeScript |
| `npm run start` | Sert le build de production |
| `npm run lint` | ESLint |
| `npm run cypress:component` | Ouvre Cypress en mode tests de composants (UI) |
| `npm run cypress:run:component` | Exécute les tests de composants en headless |

## Routes de l'application (pages)

| URL | Contenu |
|---|---|
| `/` | Liste des publications (recherche + tri) |
| `/publications/[id]` | Détail d'une publication + commentaires |
| `/publications/ajouter` | Formulaire d'ajout d'une publication |

## Route Handlers (API pour applications externes)

| Méthode | URL | Rôle |
|---|---|---|
| `GET` | `/api/publications` | Liste des publications |
| `POST` | `/api/publications` | Créer une publication |
| `GET` | `/api/publications/[id]` | Obtenir une publication |
| `PUT` | `/api/publications/[id]` | Modifier une publication |
| `DELETE` | `/api/publications/[id]` | Supprimer une publication (+ ses commentaires) |
| `GET` | `/api/publications/[id]/commentaires` | Commentaires d'une publication |
| `POST` | `/api/commentaires` | Créer un commentaire |

### Tests des Route Handlers

Les quatre verbes HTTP ont été validés à l'aide de **`curl`** (équivalent à Postman). Lancer d'abord `npm run dev`, puis dans un autre terminal :

```bash
# GET — liste
curl http://localhost:3000/api/publications

# POST — créer (retourne la publication avec son id)
curl -X POST http://localhost:3000/api/publications \
  -H 'Content-Type: application/json' \
  -d '{"titre":"Test","auteur":"darius","contenu":"exemple"}'

# GET — obtenir une publication par son id
curl http://localhost:3000/api/publications/<ID>

# PUT — modifier
curl -X PUT http://localhost:3000/api/publications/<ID> \
  -H 'Content-Type: application/json' \
  -d '{"titre":"Titre modifié"}'

# DELETE — supprimer
curl -X DELETE http://localhost:3000/api/publications/<ID>
```

Résultat attendu : `200 / 201 / 200 / 200 / 204`, puis un `GET` subséquent sur l'id supprimé retourne `404`.

## Architecture

```
next-app/
├── data/db.json                          # Persistance serveur (JSON)
├── src/
│   ├── app/
│   │   ├── page.tsx                      # Route /
│   │   ├── publications/
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx              # Route /publications/[id]
│   │   │   │   └── actions.ts            # Server Action: ajouterCommentaire
│   │   │   └── ajouter/
│   │   │       ├── page.tsx              # Route /publications/ajouter
│   │   │       └── actions.ts            # Server Action: ajouterPublication
│   │   ├── api/
│   │   │   ├── publications/route.ts     # GET liste, POST créer
│   │   │   ├── publications/[id]/route.ts              # GET, PUT, DELETE
│   │   │   ├── publications/[id]/commentaires/route.ts # GET commentaires
│   │   │   └── commentaires/route.ts     # POST commentaire
│   │   └── layout.tsx                    # Layout racine (Header, Footer, Bootstrap)
│   ├── components/                       # 11 composants React client/serveur
│   └── lib/
│       ├── store.ts                      # Accès serveur à db.json (server-only)
│       ├── apiClient.ts                  # Wrappers fetch + sync IDB côté client
│       ├── indexeddb.ts                  # Dexie — base "cepi-blog"
│       └── types.ts                      # Publication, Commentaire
└── cypress/component/                    # 11 tests, un par composant
```

**Synchronisation IndexedDB** : chaque mutation déclenchée depuis le navigateur (Server Action ou Route Handler via `apiClient.ts`) écrit la donnée dans IndexedDB (`mettreEnCachePublication`, `mettreEnCacheCommentaire`, `retirerPublicationDuCache`). En cas de lecture échouée (hors-ligne), `apiClient` tombe en fallback sur le cache IDB.

## Tester avec Cypress (tests de composants)

Prérequis : `npm install` déjà exécuté.

**Mode interactif** (recommandé pour le correcteur) :

```bash
npm run cypress:component
```

La fenêtre Cypress s'ouvre. Choisis le navigateur (Chrome / Electron) et clique sur *Start Component Testing*. Tu verras la liste des 11 specs dans `cypress/component/` ; clique sur n'importe lequel pour le lancer, ou sur *Run all specs* en haut.

**Mode headless** (CI / vérif rapide) :

```bash
npm run cypress:run:component
```

Les 11 specs s'exécutent et le résultat s'affiche en terminal.

**Note** : le serveur `npm run dev` **n'a pas besoin de tourner** pour les tests de composants — Cypress monte un mini serveur webpack Next qui isole chaque composant.

## Stack

- **Next.js 16.2.4** (App Router, Turbopack)
- **React 19.2.4**
- **TypeScript 5**
- **Bootstrap 5** + **Bootstrap Icons**
- **Dexie 4** (IndexedDB)
- **Cypress 15** (component testing)
