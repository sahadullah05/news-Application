export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  summary: string;
  tags: string[];
  code: string;
  keyPoints: string[];
}

export interface CurriculumModule {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  snippets: CodeSnippet[];
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'html-core',
    title: 'HTML5 Fundamentals & Media',
    shortTitle: 'HTML5',
    description:
      'Text formatting, images, tables, forms, audio/video tags, and semantic navigation links.',
    snippets: [
      {
        id: 'html-text-links-images',
        title: 'HTML Text, Images & Links',
        language: 'html',
        summary: 'Headings, paragraphs, emphasis, responsive images with alt text, and anchor links.',
        tags: ['HTML Text', 'HTML Images', 'HTML Links'],
        code: `<header>
  <h1>THE DAILY</h1>
  <p><strong>Breaking:</strong> Global tech shifts to <em>edge-first</em> rendering.</p>
  <nav aria-label="Main links">
    <a href="#articles">Articles</a>
    <a href="https://example.com" target="_blank" rel="noopener noreferrer">
      External Source
    </a>
    <a href="mailto:hello@thedaily.example">Email Desk</a>
  </nav>
</header>

<figure>
  <img
    src="/assets/cover.jpg"
    alt="Newsroom editors reviewing morning headlines"
    width="1200"
    height="675"
    loading="lazy"
  />
  <figcaption>Morning editorial briefing — Photo by THE DAILY</figcaption>
</figure>`,
        keyPoints: [
          'Always use one <h1> per page for clear hierarchy and SEO.',
          'Always add rel="noopener noreferrer" with target="_blank".',
          'Provide descriptive alt, width, height, and loading="lazy" on images.'
        ]
      },
      {
        id: 'html-table-forms',
        title: 'HTML Table & Accessible Forms',
        language: 'html',
        summary: 'Structured data table with thead/tbody/tfoot and validated contact form.',
        tags: ['HTML Table', 'HTML Forms'],
        code: `<!-- Semantic HTML Table -->
<table>
  <caption>Daily Crypto Snapshot</caption>
  <thead>
    <tr>
      <th scope="col">Asset</th>
      <th scope="col">Price</th>
      <th scope="col">24h Change</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Bitcoin (BTC)</td>
      <td>$98,400</td>
      <td>+2.4%</td>
    </tr>
    <tr>
      <td>Ethereum (ETH)</td>
      <td>$3,520</td>
      <td>+1.8%</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="3">Updated every 15 minutes</td>
    </tr>
  </tfoot>
</table>

<!-- Accessible HTML Form -->
<form action="/api/subscribe" method="POST">
  <label for="fullName">Full Name</label>
  <input id="fullName" name="name" type="text" required minlength="2" />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" placeholder="you@gmail.com" required />

  <label for="topic">Favorite Topic</label>
  <select id="topic" name="topic">
    <option value="world">World</option>
    <option value="crypto">Crypto & Trading</option>
    <option value="science">Science</option>
  </select>

  <label>
    <input type="checkbox" name="newsletter" checked />
    Send morning digest
  </label>

  <button type="submit">Subscribe</button>
</form>`,
        keyPoints: [
          'Use scope="col" on table headers for screen-reader accessibility.',
          'Always pair <label for="..."> with the input id.'
        ]
      },
      {
        id: 'html-audio-video',
        title: 'HTML Audio & Video Tags',
        language: 'html',
        summary: 'Native HTML5 video reels and podcast audio player with fallback sources.',
        tags: ['HTML Audio/Video Tags'],
        code: `<!-- Video Player -->
<video
  controls
  muted
  playsinline
  loop
  poster="/assets/reel-poster.jpg"
  width="360"
  height="640"
>
  <source src="/media/briefing.mp4" type="video/mp4" />
  <source src="/media/briefing.webm" type="video/webm" />
  Your browser does not support HTML5 video.
</video>

<!-- Audio Player -->
<audio controls preload="metadata">
  <source src="/media/morning-podcast.mp3" type="audio/mpeg" />
  <source src="/media/morning-podcast.ogg" type="audio/ogg" />
  Your browser does not support HTML5 audio.
</audio>`,
        keyPoints: [
          'Use muted + playsinline so mobile autoplay works smoothly.',
          'Provide poster thumbnail and multiple source formats for compatibility.'
        ]
      }
    ]
  },
  {
    id: 'css-layouts',
    title: 'CSS3, Grid, Flexbox, Animations & Bootstrap',
    shortTitle: 'CSS & UI',
    description:
      'CSS variables, Google Fonts, Font Awesome, Grid & Flexbox, Media Queries, Animations, Bootstrap, and Tailwind/MUI/Styled overview.',
    snippets: [
      {
        id: 'css-vars-fonts-anim',
        title: 'CSS Variables, Google Fonts & Animations',
        language: 'css',
        summary: 'Theme tokens using custom properties, typography setup, and keyframe transitions.',
        tags: ['Css3', 'Google Fonts', 'CSS Variables', 'CSS Animations'],
        code: `/* Google Fonts import (place in <head> or top of CSS) */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap');

:root {
  --bg: #f4f3ee;
  --fg: #111110;
  --card: #ffffff;
  --radius: 14px;
  --shadow: 4px 4px 0 var(--fg);
}

[data-theme="dark"] {
  --bg: #0c0c0d;
  --fg: #f4f3ee;
  --card: #151517;
  --shadow: 4px 4px 0 rgba(255, 255, 255, 0.16);
}

body {
  font-family: "Plus Jakarta Sans", sans-serif;
  background: var(--bg);
  color: var(--fg);
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card {
  background: var(--card);
  border: 1px solid var(--fg);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  animation: fadeSlideUp 0.35s ease-out both;
}`,
        keyPoints: [
          'CSS Variables enable instant Light/Dark theme switching without reloading.',
          'Animate transform and opacity for smooth 60fps animations.'
        ]
      },
      {
        id: 'css-grid-flex-media',
        title: 'Flexbox, Grid System & Media Queries',
        language: 'css',
        summary: 'Responsive 1→2→4 column grid, flexbox navbar, and mobile-first breakpoints.',
        tags: ['Flex box', 'Grid system', 'Media queries'],
        code: `/* Flexbox Header */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

/* CSS Grid News Feed (Mobile first) */
.news-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet */
@media (min-width: 640px) {
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .news-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
  }
}`,
        keyPoints: [
          'Use Flexbox for 1D alignment (rows OR columns); use Grid for 2D layouts.',
          'Build mobile-first with min-width media queries.'
        ]
      },
      {
        id: 'bootstrap-fontawesome',
        title: 'Bootstrap 5 Grid & Font Awesome Icons',
        language: 'html',
        summary: 'CDN setup for Bootstrap responsive columns and Font Awesome icons.',
        tags: ['Bootstrap', 'Font Awesome'],
        code: `<!-- Include in <head> -->
<link
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
  rel="stylesheet"
/>
<link
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
  rel="stylesheet"
/>

<div class="container py-4">
  <div class="row g-3">
    <div class="col-12 col-md-8">
      <div class="p-4 border rounded-3 bg-white">
        <i class="fa-solid fa-newspaper me-2"></i>
        Main News Feed
      </div>
    </div>
    <div class="col-12 col-md-4">
      <div class="p-4 border rounded-3 bg-white">
        <i class="fa-solid fa-fire me-2"></i>
        Trending Debates
      </div>
    </div>
  </div>
</div>`,
        keyPoints: [
          'Bootstrap uses a 12-column system (col-12 col-md-8 col-lg-9).',
          'Use Font Awesome classes like fa-solid fa-heart or Lucide in React.'
        ]
      },
      {
        id: 'styling-libs-overview',
        title: 'Tailwind vs Material UI vs Styled Components',
        language: 'tsx',
        summary: 'Side-by-side comparison of the three most popular React styling approaches.',
        tags: ['Tailwind', 'Material UI', 'Styled Components'],
        code: `// 1. Tailwind CSS (Utility-first, used in THE DAILY)
export const TailwindBtn = () => (
  <button className="px-4 py-2 rounded-lg bg-black text-white font-bold hover:opacity-90">
    Subscribe
  </button>
);

// 2. Material UI (Pre-built accessible component library)
// npm install @mui/material @emotion/react @emotion/styled
// import Button from '@mui/material/Button';
// <Button variant="contained">Subscribe</Button>

// 3. Styled Components (CSS-in-JS)
// npm install styled-components
// const StyledBtn = styled.button\`
//   padding: 8px 16px;
//   border-radius: 8px;
//   background: #111110;
//   color: #fff;
// \`;`,
        keyPoints: [
          'Tailwind: fastest custom UI, tiny production CSS, zero runtime cost.',
          'MUI: great for enterprise dashboards with prebuilt tables/dialogs.',
          'Styled Components: scoped dynamic CSS-in-JS tied to component props.'
        ]
      }
    ]
  },
  {
    id: 'git-advanced',
    title: 'GitHub & Advanced Git Workflows',
    shortTitle: 'Git & GitHub',
    description:
      'Branches, Pull Requests, PR review, Merge, Rebase, and Cherry-Pick workflows.',
    snippets: [
      {
        id: 'git-workflow-complete',
        title: 'Branches, PR, Review, Merge, Rebase & Cherry-Pick',
        language: 'bash',
        summary: 'Daily team commands for clean feature branches and safe conflict handling.',
        tags: ['Github', 'Advance Github', 'Branches', 'PR', 'PR review', 'Merge', 'Rebase', 'Cherry Pick'],
        code: `# 1. Start a feature branch from updated main
git checkout main
git pull origin main
git checkout -b feat/crypto-feed

# 2. Stage, commit & push for Pull Request (PR)
git add .
git commit -m "feat: add crypto news filter tab"
git push -u origin feat/crypto-feed

# 3. PR Review cycle (GitHub UI)
# -> Open PR against main, request reviewer, address review comments, push updates

# 4. Option A: Merge main into feature branch (preserves full history)
git checkout main && git pull
git checkout feat/crypto-feed
git merge main

# 5. Option B: Rebase feature branch onto latest main (linear, clean history)
git fetch origin
git rebase origin/main
# If conflict -> fix file -> git add <file> -> git rebase --continue
git push --force-with-lease

# 6. Cherry-Pick one specific hotfix commit into another branch
git log --oneline -n 5
git checkout release/v1.0
git cherry-pick <commit-hash>
git push origin release/v1.0`,
        keyPoints: [
          'Never force-push directly to main; always use --force-with-lease on feature branches.',
          'Use Merge for shared branches; use Rebase to keep local/feature commits clean.',
          'Cherry-Pick copies a single commit (great for urgent bugfixes).'
        ]
      }
    ]
  },
  {
    id: 'javascript-async',
    title: 'Advanced JavaScript & Async Patterns',
    shortTitle: 'JavaScript',
    description:
      'Callbacks, Callback Hell, Promises, Async/Await, Event Loop, Array methods, Closures, Arrow functions & Template literals.',
    snippets: [
      {
        id: 'js-async-event-loop',
        title: 'Callbacks, Callback Hell, Promises, Async/Await & Event Loop',
        language: 'javascript',
        summary: 'Evolution of async JavaScript and exact execution order in the Event Loop.',
        tags: ['Asynchronous JavaScript', 'CallBack Hell', 'Promises', 'Async Await', 'Event Loop', 'CallBack Functions'],
        code: `// 1. Callback Function
function fetchUser(id, cb) {
  setTimeout(() => cb(null, { id, name: 'Ayesha' }), 200);
}

// 2. Callback Hell (nested pyramid — hard to read/handle errors)
fetchUser(1, (err, user) => {
  if (err) return console.error(err);
  fetchPosts(user.id, (err2, posts) => {
    if (err2) return console.error(err2);
    fetchComments(posts[0].id, (err3, comments) => {
      console.log(comments);
    });
  });
});

// 3. Promises (flat chain)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

fetch('/api/articles')
  .then((res) => res.json())
  .then((data) => console.log('Articles:', data))
  .catch((err) => console.error('Failed:', err));

// 4. Async / Await (cleanest syntax)
async function loadDashboard() {
  try {
    const [articles, debates] = await Promise.all([
      fetch('/api/articles').then((r) => r.json()),
      fetch('/api/debates').then((r) => r.json())
    ]);
    return { articles, debates };
  } catch (err) {
    console.error('Error loading dashboard:', err);
  }
}

// 5. Event Loop order: Sync -> Microtasks (Promises) -> Macrotasks (setTimeout)
console.log('1: sync');
setTimeout(() => console.log('4: macrotask (setTimeout)'), 0);
Promise.resolve().then(() => console.log('3: microtask (Promise)'));
console.log('2: sync');`,
        keyPoints: [
          'Execution order: Call Stack (sync) -> Microtask Queue (Promises) -> Callback/Macrotask Queue (setTimeout).',
          'Use Promise.all() to run independent requests in parallel.'
        ]
      },
      {
        id: 'js-array-methods-closures',
        title: 'Array Methods, Closures, Arrow Functions & Template Literals',
        language: 'javascript',
        summary: 'map, filter, forEach, find, reduce, some, every, flat plus closures and ES6 syntax.',
        tags: ['Map', 'Filter', 'ForEach', 'Find', 'Reduce', 'Some', 'Every', 'Flat', 'Closures', 'Arrow Functions', 'Template Literals'],
        code: `const articles = [
  { id: 1, title: 'BTC Rally', section: 'Crypto', views: 1200, tags: ['btc', 'etf'] },
  { id: 2, title: 'Wind Grid', section: 'Science', views: 850, tags: ['energy'] },
  { id: 3, title: 'ETH Custody', section: 'Crypto', views: 600, tags: ['eth', 'defi'] }
];

// map: transform each item
const titles = articles.map((a) => a.title);

// filter: keep matching items
const cryptoOnly = articles.filter((a) => a.section === 'Crypto');

// find: first matching item
const topPost = articles.find((a) => a.views > 1000);

// reduce: accumulate into a single value
const totalViews = articles.reduce((sum, a) => sum + a.views, 0);

// some & every: boolean checks
const hasViral = articles.some((a) => a.views >= 1000); // true
const allPositive = articles.every((a) => a.views > 0); // true

// flat: flatten nested arrays
const allTags = articles.map((a) => a.tags).flat();

// forEach + Arrow Function + Template Literal
articles.forEach((a) => console.log(\`[\${a.section}] \${a.title}: \${a.views} views\`));

// Closure: inner function remembers outer scope variable
function createCounter(start = 0) {
  let count = start;
  return () => {
    count += 1;
    return count;
  };
}
const nextLike = createCounter(10);
console.log(nextLike()); // 11
console.log(nextLike()); // 12`,
        keyPoints: [
          'map/filter/find/reduce/flat never mutate the original array.',
          'Closures keep private state alive without polluting global scope.'
        ]
      }
    ]
  },
  {
    id: 'react-core',
    title: 'React Components, JSX, State, Events & Forms',
    shortTitle: 'React Core',
    description:
      'Rendering, StrictMode, JSX, styling, lists, conditional rendering, fragments, destructuring, useState, and Parent↔Child props.',
    snippets: [
      {
        id: 'react-render-jsx-props',
        title: 'StrictMode, JSX, Destructuring, Lists & Fragments',
        language: 'tsx',
        summary: 'How React mounts, reusable components, conditional rendering, and clean keys.',
        tags: ['How React is Rendered', 'Strict Mode', 'JSX', 'Props Destructuring', 'Rendering Lists', 'Conditional Rendering', 'React Fragments'],
        code: `import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';

interface ArticleCardProps {
  title: string;
  section: string;
  featured?: boolean;
  onSelect: (title: string) => void; // Child -> Parent callback
}

// Reusable component with destructured props & inline/class styling
function ArticleCard({ title, section, featured = false, onSelect }: ArticleCardProps) {
  return (
    <article
      style={{ borderWidth: featured ? 2 : 1 }}
      className="p-4 rounded-xl border border-black bg-white"
    >
      <p className="text-xs font-mono">{section}</p>
      <h3 className="font-bold text-lg">{title}</h3>
      {/* Conditional Rendering */}
      {featured && <span className="text-xs font-bold">Top Story</span>}
      <button onClick={() => onSelect(title)}>Open</button>
    </article>
  );
}

// Parent Component passing Props down & receiving events back up
export function Feed() {
  const [selected, setSelected] = useState<string | null>(null);
  const items = [
    { id: '1', title: 'Global Chip Trade', section: 'World', featured: true },
    { id: '2', title: 'Spot Crypto Liquidity', section: 'Crypto' }
  ];

  return (
    <>
      {selected && <p>Selected: {selected}</p>}
      {items.map((item) => (
        <ArticleCard
          key={item.id}
          title={item.title}
          section={item.section}
          featured={item.featured}
          onSelect={(t) => setSelected(t)}
        />
      ))}
    </>
  );
}

// React entry point with StrictMode
// createRoot(document.getElementById('root')!).render(
//   <StrictMode><Feed /></StrictMode>
// );`,
        keyPoints: [
          'StrictMode double-invokes renders/effects in dev only to expose bugs.',
          'Use Fragments (<>...</>) to avoid unnecessary wrapper <div>s.',
          'Always pass unique stable keys when rendering lists with .map().'
        ]
      },
      {
        id: 'react-state-forms',
        title: 'useState in Depth, State vs Props & Controlled Forms',
        language: 'tsx',
        summary: 'Immutable state updates, functional setter pattern, and form handling in React.',
        tags: ['UseState in Depth', 'State vs Props', 'State, Events, Forms'],
        code: `import { FormEvent, useState } from 'react';

export function TagForm() {
  const [tag, setTag] = useState('');
  const [tags, setTags] = useState<string[]>(['Crypto', 'Tech']);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = tag.trim();
    if (!clean) return;
    // Functional update ensures latest state even with batched updates
    setTags((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
    setTag('');
  };

  const removeTag = (target: string) => {
    setTags((prev) => prev.filter((item) => item !== target));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        placeholder="Add a tag..."
      />
      <button type="submit">Add</button>
      <ul>
        {tags.map((item) => (
          <li key={item}>
            #{item}{' '}
            <button type="button" onClick={() => removeTag(item)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </form>
  );
}`,
        keyPoints: [
          'Props are read-only inputs from parent; State is mutable local memory.',
          'Never mutate arrays/objects directly — create a new copy with spread or .filter().'
        ]
      }
    ]
  },
  {
    id: 'state-nextjs',
    title: 'Context API, Redux Toolkit, Next.js & Vercel',
    shortTitle: 'State & Next.js',
    description:
      'Global state with Context API and Redux Toolkit + Thunk, Next.js App Router, and Vercel deployment.',
    snippets: [
      {
        id: 'react-context-api',
        title: 'Context API (Theme / Auth Provider)',
        language: 'tsx',
        summary: 'Share global theme or user state across deeply nested components without prop drilling.',
        tags: ['State Management - Context Api'],
        code: `import { createContext, ReactNode, useContext, useState } from 'react';

type Theme = 'light' | 'dark';
interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}`,
        keyPoints: [
          'Best for low-frequency global values like theme, auth user, or locale.',
          'Wrap context access in a custom hook with a null guard.'
        ]
      },
      {
        id: 'redux-toolkit-thunk',
        title: 'Redux & Redux Toolkit with createAsyncThunk',
        language: 'ts',
        summary: 'Modern RTK slice, async thunk API fetch, and store setup.',
        tags: ['Redux & Redux ToolKit with Thunk'],
        code: `// npm install @reduxjs/toolkit react-redux
import { createAsyncThunk, createSlice, configureStore } from '@reduxjs/toolkit';

export const fetchNews = createAsyncThunk('news/fetchAll', async () => {
  const res = await fetch('/api/articles');
  if (!res.ok) throw new Error('Failed to load news');
  return await res.json();
});

const newsSlice = createSlice({
  name: 'news',
  initialState: { items: [] as any[], loading: false, error: null as string | null },
  reducers: {
    clearError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unknown error';
      });
  }
});

export const store = configureStore({ reducer: { news: newsSlice.reducer } });`,
        keyPoints: [
          'Redux Toolkit uses Immer under the hood so slice updates look clean & safe.',
          'createAsyncThunk handles pending / fulfilled / rejected lifecycles automatically.'
        ]
      },
      {
        id: 'nextjs-vercel',
        title: 'Next.js App Router & Vercel Deployment',
        language: 'tsx',
        summary: 'Server Component data fetching in Next.js and zero-config Vercel deploy steps.',
        tags: ['NextJS', 'FrontEnd Deployment through Vercel'],
        code: `// app/articles/page.tsx (Next.js Server Component)
export default async function ArticlesPage() {
  const res = await fetch('https://api.example.com/articles', {
    next: { revalidate: 60 } // ISR: refresh every 60s
  });
  const articles: { id: string; title: string }[] = await res.json();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold">Latest News</h1>
      {articles.map((a) => (
        <article key={a.id} className="py-4 border-b">
          {a.title}
        </article>
      ))}
    </main>
  );
}

/*
Deploy frontend to Vercel:
1. Push project to GitHub
2. Go to vercel.com -> Add New Project -> Import Repo
3. Set Build Command: npm run build | Output: dist (Vite) or .next (Next.js)
4. Add Environment Variables -> Click Deploy
*/`,
        keyPoints: [
          'Next.js supports SSR, SSG, ISR, and API routes in one framework.',
          'Vercel automatically deploys preview URLs on every Pull Request.'
        ]
      }
    ]
  },
  {
    id: 'nodejs-express',
    title: 'Node.js Runtime & Express.js REST API',
    shortTitle: 'Node & Express',
    description:
      'Event Loop queues, File System (fs), HTTP server, NPM, and Express CRUD REST APIs (without DB).',
    snippets: [
      {
        id: 'node-core-http-fs',
        title: 'Node.js EventLoop, File System (fs) & HTTP Server',
        language: 'javascript',
        summary: 'Built-in Node.js modules and Microtask vs Callback queue ordering.',
        tags: ['NodeJS', 'EventLoop', 'Microtask queue', 'File System', 'HTTP'],
        code: `import http from 'node:http';
import fs from 'node:fs/promises';

// Microtask vs Callback Queue demo
process.nextTick(() => console.log('1: process.nextTick'));
Promise.resolve().then(() => console.log('2: Promise microtask'));
setTimeout(() => console.log('3: timers / callback queue'), 0);

const server = http.createServer(async (req, res) => {
  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }
  if (req.url === '/log' && req.method === 'GET') {
    await fs.appendFile('access.log', \`\${new Date().toISOString()} \${req.url}\\n\`);
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Logged');
  }
  res.writeHead(404);
  res.end('Not Found');
});

server.listen(process.env.PORT || 3000);`,
        keyPoints: [
          'Node.js runs single-threaded non-blocking I/O using libuv.',
          'process.nextTick and Promise microtasks drain before timer callbacks.'
        ]
      },
      {
        id: 'express-crud-api',
        title: 'Express.js RESTful API CRUD (Without Database)',
        language: 'javascript',
        summary: 'GET, POST, PUT, DELETE routes using in-memory array storage.',
        tags: ['ExpressJS', 'Restful Apis', 'CRUD'],
        code: `// npm install express
import express from 'express';

const app = express();
app.use(express.json());

let articles = [
  { id: 1, title: 'Global Chip Trade', section: 'World' },
  { id: 2, title: 'Bitcoin ETF Volume', section: 'Crypto' }
];

// READ ALL
app.get('/api/articles', (_req, res) => res.json(articles));

// READ ONE
app.get('/api/articles/:id', (req, res) => {
  const item = articles.find((a) => a.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Article not found' });
  res.json(item);
});

// CREATE
app.post('/api/articles', (req, res) => {
  const { title, section } = req.body;
  if (!title || !section) return res.status(400).json({ error: 'title & section required' });
  const created = { id: Date.now(), title, section };
  articles.push(created);
  res.status(201).json(created);
});

// UPDATE
app.put('/api/articles/:id', (req, res) => {
  const item = articles.find((a) => a.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  item.title = req.body.title ?? item.title;
  item.section = req.body.section ?? item.section;
  res.json(item);
});

// DELETE
app.delete('/api/articles/:id', (req, res) => {
  articles = articles.filter((a) => a.id !== Number(req.params.id));
  res.status(204).send();
});

app.listen(process.env.PORT || 3000, () => console.log('API running'));`,
        keyPoints: [
          'Use proper HTTP status codes: 200 OK, 201 Created, 204 No Content, 400, 404.',
          'Always validate req.body before creating or updating resources.'
        ]
      }
    ]
  },
  {
    id: 'mongodb-mongoose',
    title: 'MongoDB, Atlas, Compass & Mongoose CRUD',
    shortTitle: 'MongoDB',
    description:
      'SQL vs NoSQL comparison, MongoDB Atlas connection string, Compass inspection, and Mongoose schema/queries.',
    snippets: [
      {
        id: 'mongo-mongoose-crud',
        title: 'MongoDB Connection, Schema & CRUD Queries',
        language: 'javascript',
        summary: 'Connect safely via process.env.MONGO_URI and perform Mongoose queries.',
        tags: ['MongoDB', 'SQL vs NoSQL', 'MongoDB Atlas', 'MongoDB Compass', 'Mongoose Queries'],
        code: `// npm install mongoose dotenv
import mongoose from 'mongoose';

// Connect to MongoDB Atlas (inspect collections locally with MongoDB Compass)
export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('Missing MONGO_URI env var');
  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    section: { type: String, enum: ['World', 'Business', 'Crypto', 'Culture', 'Science'] },
    region: { type: String, default: 'Worldwide' },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Article = mongoose.model('Article', articleSchema);

// Common Mongoose CRUD Queries
// Create: await Article.create({ title: 'AI Chips', section: 'Science' });
// Read:   await Article.find({ section: 'Crypto' }).sort({ createdAt: -1 }).limit(10);
// Update: await Article.findByIdAndUpdate(id, { $inc: { views: 1 } }, { new: true });
// Delete: await Article.findByIdAndDelete(id);`,
        keyPoints: [
          'SQL (Postgres/MySQL): rigid tables & joins, strong ACID transactions.',
          'NoSQL (MongoDB): flexible JSON-like documents, fast horizontal scaling.',
          'Never commit MONGO_URI — always store it in .env / host secrets.'
        ]
      }
    ]
  },
  {
    id: 'security-auth',
    title: 'Security, Auth (JWT, Bcrypt, Helmet, Cookies, Passport)',
    shortTitle: 'Auth & Security',
    description:
      'Authentication vs Authorization, password hashing with Bcrypt, HTTP-only JWT cookies, Helmet headers, Passport.js & protected route middleware.',
    snippets: [
      {
        id: 'auth-jwt-bcrypt-helmet',
        title: 'Bcrypt, JWT Cookies, Helmet & Protected Route Middleware',
        language: 'javascript',
        summary: 'Production-safe auth flow keeping secrets strictly in environment variables.',
        tags: ['Authentication vs Authorization', 'Bcrypt', 'Helmet', 'JWT', 'Cookies', 'Protected Routings', 'Middlewares'],
        code: `// npm install express bcryptjs jsonwebtoken cookie-parser helmet
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

const app = express();
app.use(helmet()); // Sets secure HTTP response headers
app.use(express.json());
app.use(cookieParser());

const JWT_SECRET = process.env.JWT_SECRET; // NEVER hardcode secrets

// Register: Hash password with Bcrypt (cost 12)
app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 12);
  // Save { email, passwordHash: hash, role: 'user' } in DB...
  res.status(201).json({ ok: true, hashed: Boolean(hash) });
});

// Login: Verify password & issue HttpOnly JWT cookie
app.post('/api/auth/login', async (req, res) => {
  const user = { id: 'u1', role: 'editor', passwordHash: req.body.storedHash };
  const valid = await bcrypt.compare(req.body.password, user.passwordHash);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
  res.cookie('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  });
  res.json({ ok: true });
});

// Authentication Middleware (Who are you?)
export function requireAuth(req, res, next) {
  const token = req.cookies.session;
  if (!token) return res.status(401).json({ error: 'Login required' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Authorization Middleware (Are you allowed?)
export const requireRole = (role) => (req, res, next) => {
  if (req.user?.role !== role) return res.status(403).json({ error: 'Forbidden' });
  next();
};

app.delete('/api/articles/:id', requireAuth, requireRole('editor'), (_req, res) => {
  res.json({ deleted: true });
});`,
        keyPoints: [
          'Authentication verifies identity (401); Authorization checks role/permissions (403).',
          'Store JWTs in HttpOnly, Secure cookies to mitigate XSS token theft.',
          'Passport.js plugs in cleanly as Express middleware for OAuth (Google, GitHub) & local strategies.'
        ]
      }
    ]
  },
  {
    id: 'media-upload',
    title: 'Multer, Cloudinary & AWS S3 Overview',
    shortTitle: 'Media Upload',
    description:
      'File uploads with Multer validation and cloud media storage with Cloudinary / AWS S3.',
    snippets: [
      {
        id: 'multer-cloudinary-s3',
        title: 'Multer Upload + Cloudinary Integration',
        language: 'javascript',
        summary: 'Safely accept image/video uploads with size & MIME filtering and store in cloud.',
        tags: ['Multer - Media Uploading', 'Cloudinary', 'AWS S3 Bucket'],
        code: `// npm install multer cloudinary
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];
    cb(null, allowed.includes(file.mimetype));
  }
});

// Express route handler
// app.post('/api/upload', upload.single('media'), async (req, res) => {
//   const b64 = req.file.buffer.toString('base64');
//   const dataUri = \`data:\${req.file.mimetype};base64,\${b64}\`;
//   const result = await cloudinary.uploader.upload(dataUri, { resource_type: 'auto' });
//   res.json({ url: result.secure_url });
// });

/*
AWS S3 Bucket Overview:
- Create private S3 bucket + IAM role with minimal PutObject/GetObject rights
- Prefer pre-signed upload URLs so large videos upload directly from browser -> S3
- Serve assets globally via CloudFront CDN
*/`,
        keyPoints: [
          'Always enforce fileSize limits and allow-listed MIME types in Multer.',
          'Never store user uploads on ephemeral server disk in production — use Cloudinary or S3.'
        ]
      }
    ]
  },
  {
    id: 'cicd-docker-cloud',
    title: 'CI/CD (GitHub Actions), Docker & Cloud Deployment',
    shortTitle: 'CI/CD & Docker',
    description:
      'Automated build/test pipeline with GitHub Actions, multi-stage Dockerfile, and Railway / AWS / GCP / Azure container deployment.',
    snippets: [
      {
        id: 'github-actions-cicd',
        title: 'GitHub Actions CI/CD Pipeline',
        language: 'yaml',
        summary: 'Automated lint, type-check, build, and Docker image push on every push to main.',
        tags: ['CI / CD', 'Github Actions'],
        code: `# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build

  deploy-container:
    needs: build-and-test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Docker Image
        run: docker build -t the-daily:latest .
      # Push to GHCR / Docker Hub / AWS ECR / GCP Artifact Registry using GitHub Secrets
      # Trigger Railway / Cloud Run / ECS / Azure Container Apps deploy`,
        keyPoints: [
          'CI runs automatically on PRs to catch broken TypeScript or builds before merging.',
          'CD deploys only after CI passes on main, using encrypted repository secrets.'
        ]
      },
      {
        id: 'dockerfile-cloud',
        title: 'Dockerfile & Cloud Container Deployment',
        language: 'dockerfile',
        summary: 'Production multi-stage Dockerfile ready for Railway, GCP Cloud Run, AWS ECS, or Azure.',
        tags: ['Dockers', 'Containterization', 'Railway', 'AWS', 'GCP', 'Azure'],
        code: `# Dockerfile (Multi-stage production build)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["npm", "start"]

# Local Docker commands:
# docker build -t the-daily .
# docker run -p 3000:3000 --env-file .env the-daily

# Cloud targets:
# - Railway: connect GitHub repo -> auto-detects Dockerfile -> set env vars -> deploy
# - GCP Cloud Run: gcloud run deploy the-daily --source . --region asia-east1
# - AWS ECS/App Runner & Azure Container Apps: point directly to your pushed image`,
        keyPoints: [
          'Multi-stage builds keep production containers small and fast.',
          'Pass secrets at runtime via --env-file or cloud Secret Manager — never COPY .env into an image.'
        ]
      }
    ]
  },
  {
    id: 'mern-stack-blueprint',
    title: 'React Router, Nodemailer, Postman & Full-Stack Deployment',
    shortTitle: 'MERN Stack',
    description:
      'Complete production stack blueprint: React Router protected routes, Nodemailer SMTP emails, Postman API testing, and Vercel + Render/Railway + MongoDB Atlas deployment.',
    snippets: [
      {
        id: 'react-router-protected',
        title: 'React Router v6 (Routes, Dynamic Params & ProtectedRoute)',
        language: 'tsx',
        summary: 'Client-side routing with nested layouts, dynamic article URLs, and auth guard.',
        tags: ['React.js', 'React Router', 'Protected Routes'],
        code: `// npm install react-router-dom
import { BrowserRouter, Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated }: { isAuthenticated: boolean }) {
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function ArticleDetailPage() {
  const { id } = useParams(); // Reads :id from /articles/:id
  return <h1>Reading Article #{id}</h1>;
}

export function AppRoutes({ isAuthenticated }: { isAuthenticated: boolean }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Feed Page</div>} />
        <Route path="/shorts" element={<div>Shorts Reels</div>} />
        <Route path="/articles/:id" element={<ArticleDetailPage />} />
        <Route path="/login" element={<div>Login Page</div>} />

        {/* Protected routes (require JWT session) */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/profile" element={<div>My Profile</div>} />
          <Route path="/messages" element={<div>Direct Messages</div>} />
          <Route path="/create" element={<div>Create Studio</div>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}`,
        keyPoints: [
          'Use Outlet inside ProtectedRoute to guard multiple private pages cleanly.',
          'Always include a wildcard "*" fallback route to avoid blank 404 screens.'
        ]
      },
      {
        id: 'nodemailer-email-service',
        title: 'Nodemailer Email Service (Welcome & Password Reset)',
        language: 'javascript',
        summary: 'Send transactional emails via SMTP using environment variables only.',
        tags: ['Email', 'Nodemailer', 'Node.js'],
        code: `// npm install nodemailer
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // e.g. smtp.gmail.com or smtp.resend.com
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS // Use App Password / API key in .env
  }
});

export async function sendWelcomeEmail({ to, name }) {
  return transporter.sendMail({
    from: \`"THE DAILY" <\${process.env.SMTP_FROM}>\`,
    to,
    subject: 'Welcome to THE DAILY',
    text: \`Hi \${name}, thanks for joining THE DAILY.\`,
    html: \`<h2>Welcome, \${name}!</h2><p>Thanks for joining THE DAILY.</p>\`
  });
}`,
        keyPoints: [
          'Never hardcode SMTP passwords — use an App Password stored in server .env.',
          'Always escape or sanitize any user-supplied text before placing it inside HTML emails.'
        ]
      },
      {
        id: 'postman-api-testing',
        title: 'Postman API Testing Workflow & Test Script',
        language: 'javascript',
        summary: 'Test Auth, CRUD, and Multer uploads with Postman environments & automated assertions.',
        tags: ['API Testing', 'Postman', 'Express.js'],
        code: `/*
Postman Environment Variables:
  baseUrl = http://localhost:5000 (switch to Render/Railway URL in prod)
  token   = (auto-saved after Login)

Requests to organize in Collection:
  1. POST {{baseUrl}}/api/auth/register   (JSON body)
  2. POST {{baseUrl}}/api/auth/login      (JSON body -> saves cookie/token)
  3. GET  {{baseUrl}}/api/articles        (check 200 OK & array)
  4. POST {{baseUrl}}/api/articles        (Bearer {{token}} or Cookie)
  5. POST {{baseUrl}}/api/upload          (Body -> form-data -> media: File)
  6. DELETE {{baseUrl}}/api/articles/:id  (requires editor role)
*/

// Paste inside Postman -> Tests tab on Login request:
pm.test('Status code is 200', function () {
  pm.response.to.have.status(200);
});

const json = pm.response.json();
if (json.token) {
  pm.environment.set('token', json.token);
}
pm.test('Response contains ok flag', function () {
  pm.expect(json.ok).to.eql(true);
});`,
        keyPoints: [
          'Use {{baseUrl}} so you can switch between localhost and production in 1 click.',
          'Automate status code and schema checks inside Postman Tests tab.'
        ]
      },
      {
        id: 'deploy-vercel-render-atlas',
        title: 'Deployment Stack: Vercel + Render/Railway + MongoDB Atlas',
        language: 'javascript',
        summary: 'End-to-end CORS setup and environment checklist connecting frontend, backend & DB.',
        tags: ['Vercel', 'Render', 'Railway', 'MongoDB Atlas', 'Deployment'],
        code: `// server.js (Express CORS allowing your Vercel frontend)
import express from 'express';
import cors from 'cors';

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL, // e.g. https://the-daily.vercel.app
    credentials: true // Needed for HttpOnly JWT cookies
  })
);

/*
1) DATABASE — MongoDB Atlas
   - Create free M0 cluster -> Add DB user -> Copy SRV URI into MONGO_URI
   - Network Access: allow your backend host (Render/Railway)

2) BACKEND — Render or Railway
   - Connect GitHub repo (root: /server)
   - Build: npm install | Start: node server.js
   - Env vars:
       PORT=5000
       CLIENT_URL=https://your-app.vercel.app
       MONGO_URI=your_atlas_uri
       JWT_SECRET=strong_random_secret
       CLOUDINARY_CLOUD_NAME=...
       CLOUDINARY_API_KEY=...
       CLOUDINARY_API_SECRET=...
       SMTP_HOST=...
       SMTP_PORT=587
       SMTP_USER=...
       SMTP_PASS=...
       SMTP_FROM=no-reply@yourdomain.com

3) FRONTEND — Vercel
   - Connect GitHub repo (root: /client or /)
   - Build: npm run build | Output: dist
   - Env var: VITE_API_URL=https://your-backend.onrender.com
   - Add vercel.json rewrite for React Router SPA refresh support:
     { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
*/`,
        keyPoints: [
          'Set credentials: true on both Express CORS and frontend fetch() when using JWT cookies.',
          'Add the Vercel SPA rewrite rule so refreshing /articles/123 never returns 404.'
        ]
      }
    ]
  }
];
