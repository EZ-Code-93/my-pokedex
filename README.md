# PokéDex Pro — Interactive Pokémon Explorer & Team Builder

A responsive, multi-page React application powered by the [PokéAPI](https://pokeapi.co/api/v2). Trainers can register their profile, explore and filter over 1,300 Pokémon across all generations, inspect deep stats, evolution trees, and calculated type weaknesses inside a classic Pokédex interface, and draft a persistent 6-Pokémon roster.

---

## Features

- **Trainer Onboarding & Persistence:** First-time visitors register their Trainer name, which persists across browser sessions via `localStorage`.

- **Interactive PokéDex Device (`/pokedex` & `/pokedex/:name`):**
  - Search any Pokémon by name or National Pokédex ID.
  - Visualizes base stats (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed) with proportional progress bars.
  - Recursively flattens nested evolution trees (including branching evolutions like Eevee) into clickable stage links.
  - Calculates combined `2x` and `4x` defensive type weaknesses across dual-type combinations.

- **Global Discovery Grid (`/explore`):**
  - Real-time prefix search (`startsWith`) and elemental type filtering across the entire Pokémon index.
  - Client-side pagination (`20` Pokémon per page) backed by parallel batch fetching (`Promise.all`).
  - One-click inspection in the PokéDex or direct drafting onto the active team.

- **Active 6-Slot Roster (`/your-team`):**
  - Displays the Trainer's saved 6-Pokémon belt with quick links to inspect stats or release team members.

---

## Tech Stack & Dependencies

### Core Dependencies
- **[React (`^19.3.1`)](https://react.dev):** Component-based UI architecture using Hooks (`useState`, `useEffect`, `useMemo`).

- **[React Router (`^8.5.3`)](https://reactrouter.com):** Client-side routing with dynamic URL parameters (`/pokedex/:name`) and active navigation links (`NavLink`).

- **CSS Modules:** Scoped component stylesheets (`*.module.css`) for modular, conflict-free styling.


### Build & Development Tools

- **[Vite (`^8.4.0`)](https://vite.dev)** & **`@vitejs/plugin-react` (`^6.3.0`):** Fast dev server with Hot Module Replacement (HMR) and optimized production bundling.

- **[ESLint (`^10.15.0`)](https://eslint.org):** Configured with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`.

---

## Project Structure

```text
my-pokedex/
├── node_modules/
├── src/
│   ├── assets/                # Local images and media (empty)
│   ├── components/            # Reusable UI components
│   │   ├── Header.jsx         # Conditional Trainer welcome banner
│   │   └── NavBar.jsx         # Top navigation bar using NavLink
│   ├── pages/                 # Route-level page views
│   │   ├── Home.jsx           # Trainer registration & portal landing page
│   │   ├── PokeDex.jsx        # Classic Pokédex screen, stats, evolutions & weaknesses
│   │   ├── ExplorePokemon.jsx # Paginated discovery grid with search & type filters
│   │   └── YourTeam.jsx       # 6-slot active Pokémon roster management
│   ├── services/              # Data fetching & browser storage abstraction
│   │   ├── pokeApi.js         # PokéAPI client, data normalizer & math helpers
│   │   └── storageService.js  # Safe localStorage wrapper for cache, profile & team
│   ├── styles/                # Scoped CSS Modules for components and pages
│   │   ├── ExplorePokemon.module.css
│   │   ├── Header.module.css
│   │   ├── Home.module.css
│   │   ├── NavBar.module.css
│   │   ├── PokeDex.module.css
│   │   └── YourTeam.module.css
│   ├── App.css                # Global app styles
│   ├── App.jsx                # Route definitions
│   ├── index.css              # Base reset & global styles
│   └── main.jsx               # Application entry point & BrowserRouter
├── eslint.config.js           # ESLint flat configuration
├── index.html                 # HTML entry template
├── package.json               # Scripts and dependencies
└── vite.config.js             # Vite bundler configuration
```

---

## Architecture & Engineering Highlights

1. **Layered Service Architecture (`src/services/`):**
   - Network logic (`pokeApi.js`) and browser persistence (`storageService.js`) are decoupled from React UI components.
   - Raw PokéAPI payloads are normalized into lightweight objects (`id`, `name`, `sprite`, `types`, `stats`, `speciesUrl`) before caching, keeping `localStorage` usage minimal.
2. **Client-Side Caching:**
   - Repeated lookups for Pokémon details, species data, and type relations are served immediately from `localStorage`, eliminating redundant network requests.
3. **Race-Condition Prevention (`AbortController`):**
   - Every `useEffect` data fetch passes an `AbortSignal` into `pokeApi.js` and aborts in-flight requests during cleanup, preventing stale responses from overwriting the UI during rapid navigation or typing.
4. **Parallel & Recursive Data Resolution:**
   - Uses `Promise.all()` to fetch paginated Pokémon batches, evolution stage sprites, and dual-type damage relations concurrently.

---

## Getting Started (Local Setup)

### Prerequisites
- **Node.js** (v20.19+ or v22.12+ recommended for Vite 8)
- **npm** (included with Node.js)

### Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/EZ-Code-93/my-pokedex.git
   cd my-pokedex
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

### Available Scripts
- `npm run dev` — Starts the Vite development server.
- `npm run build` — Bundles the app for production into the `dist/` folder.
- `npm run preview` — Serves the production `dist/` build locally to verify before deploying.
- `npm run lint` — Runs ESLint across all `.js` and `.jsx` files.

## Deploying on RENDER
No code changes required for deployment!!!

Required Code Check Before Deploying
1.	Verify npm run build locally: Run npm run build in your terminal to confirm Vite compiles dist/ with zero import or case-sensitivity errors (Linux servers on Render are strictly case-sensitive—e.g., importing ./pokeApi when the file is pokeApi.js works on Mac/Windows, while a wrong capital letter will fail on Render).
Step-by-Step on Render
1.	Push your latest code to a GitHub repository.
2.	Log in to Render and click New + → Static Site.
3.	Connect your GitHub account and select your my-pokedex repository.
4.	Enter these exact build settings:
o	Name: my-pokedex (or any subdomain you want)
o	Branch: main
o	Build Command: npm run build
o	Publish Directory: dist
5.	Click Deploy Static Site.
Crucial Step for React Router: Add a Rewrite Rule
Because the application uses BrowserRouter with routes like /pokedex/pikachu and /explore, refreshing the page on those sub-routes will cause Render to look for a literal /explore/index.html file and show a 404 Not Found unless you add one rewrite rule:
1.	Once your site is created in Render, open your site dashboard and go to Redirects/Rewrites in the left sidebar.
2.	Click Add Rule and enter:
o	Source: /*
o	Destination: /index.html
o	Action: Rewrite
3.	Click Save Changes. Now direct links and browser refreshes will work on every route.


## Developer Notes
This application has been thoroughly tested and at this time there are no bugs, however I have not yet added any tests to this repo so make changes at your own risk. I will add some unit tests at a later date or feel free to add your own tests. 
SOME CONSIDERATIONS: pokeAPI offers massive payloads for each pokemon and local storage is capped at 5mb so take care if you decide to alter the normalization method in pokeAPI.js as too much data will overload the storage capacity. You will need to keep all caching functions as is so that existing data from previous api calls are returned from local storage, as repeated API calls of the same data will get your IP addess banned from using pokeAPI.

Challenges:
some of the challenges I faced in this build were:
- Working with deeply nested data:
  - Chaining endpoints and using recursion to traverse the tree for evolution data
  - Type weakness calculations were especially difficult to work with
- Minimizing the data returned so that all 1300+ pokemon could be fetched and stored without surpassing the storage limits
- Making sure that all fetched data was stored and repeated calls returned the stored data instead of re-fetching the item so I could stay compliant with pokeAPI regulations

Plans for the future:
- Currently all the filter and search logic is held within ExplorePokemon.jsx which makes the files quite verbose. I would like to at some point move those functions into their own filter and search file and import them into ExplorePokemon to align with the modular layout of the application.
- I would like to set up password and authentication flows to the entry portal
- It would be cool to allow users to interact with one another. They could battle each other with their teams one matchup at a time and based on the collective damage determine the victor.
- It would also be cool to set up messaging between users. Maybe integrate a discord api and link it to a chat page so trainers could communicate and coordinate battles.
- Set up an awards system and a user profile page where users could display the trophies that they have earned from battles.
- Integrate a full postgre database for a larger dataset collection
