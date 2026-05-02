# React Lazy Loading — Class Notes

**Topic:** Code Splitting & Lazy Loading in React  
**Component Style:** Functional Components  

---

## 1. What is Lazy Loading?

By default, React bundles your **entire app** into a single JavaScript file. The browser must download it all before anything renders — even pages the user may never visit.

**Lazy Loading** delays loading a component until it is actually needed. React splits the bundle into smaller chunks and downloads each chunk on demand.

> **Analogy:** Don't buy groceries for the whole year. Buy only what you need this week.

**Benefits:**
- Faster initial page load
- Smaller bundle size delivered upfront
- Better performance on slow networks

---

## 2. The Two APIs You Need

### `React.lazy()`
Wraps a **dynamic `import()`** to create a lazy component reference.

### `<Suspense>`
Wraps the lazy component in JSX and shows a **fallback UI** while the chunk is downloading.

---

## 3. Basic Syntax

```jsx
import { lazy, Suspense } from 'react';

// Step 1 — wrap dynamic import with lazy()
const HeavyChart = lazy(() => import('./HeavyChart'));

// Step 2 — wrap the component in <Suspense> with a fallback
function Dashboard() {
  return (
    <Suspense fallback={<p>Loading chart...</p>}>
      <HeavyChart />
    </Suspense>
  );
}

export default Dashboard;
```

### How it works step by step

1. `lazy()` receives a function that calls `import('./HeavyChart')`
2. When `<HeavyChart />` first renders, React calls that function
3. While the chunk downloads, React throws a Promise internally
4. `<Suspense>` catches it and renders `fallback`
5. Once the chunk loads, React renders `<HeavyChart />`

---

## 4. Important Rules

| Rule | Detail |
|------|--------|
| Default exports only | `React.lazy` only works with `export default` |
| Must use `<Suspense>` | Without it, React throws an error |
| One `<Suspense>` can wrap many lazy components | All share the same fallback |
| `fallback` can be any JSX | Spinner, skeleton screen, plain text |

---

## 5. Route-Based Lazy Loading

The most common and impactful use case. Each page becomes its own chunk.

```jsx
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy import each page
const Home      = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings  = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<p>Loading page...</p>}>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings"  element={<Settings />} />
      </Routes>
    </Suspense>
  );
}

export default App;
```

> **Tip:** Open the browser's Network tab and navigate between routes. You will see new `.chunk.js` files download on demand — great demo for students!

---

## 6. Lazy Loading Modals (On User Trigger)

Load heavy components only when the user opens them.

```jsx
import { lazy, Suspense, useState } from 'react';

const UserModal = lazy(() => import('./UserModal'));

function UserPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <button onClick={() => setShowModal(true)}>Open Profile</button>

      {showModal && (
        <Suspense fallback={<p>Loading modal...</p>}>
          <UserModal onClose={() => setShowModal(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default UserPage;
```

---

## 7. Lazy Loading Heavy Libraries

Useful for chart libraries, rich text editors, or any large third-party package.

```jsx
import { lazy, Suspense } from 'react';

// Only downloaded when this component renders
const RevenueChart = lazy(() => import('./RevenueChart'));

function ReportsPage() {
  return (
    <section>
      <h1>Monthly Report</h1>
      <Suspense fallback={<p>Loading chart...</p>}>
        <RevenueChart />
      </Suspense>
    </section>
  );
}

export default ReportsPage;
```

---

## 8. Error Boundaries — Do Not Skip This

`<Suspense>` handles **loading state**. It does NOT handle **network failures**.  
If the chunk fails to download (bad connection, 404), you need an **Error Boundary**.

```jsx
import { useState } from 'react';

// Functional Error Boundary using react-error-boundary (recommended)
// Install: npm install react-error-boundary

import { ErrorBoundary } from 'react-error-boundary';
import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div>
      <p>Something went wrong: {error.message}</p>
      <button onClick={resetErrorBoundary}>Try Again</button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <Suspense fallback={<p>Loading...</p>}>
        <HeavyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
```

> **Note:** The classic class-based `ErrorBoundary` still works but `react-error-boundary` is the modern functional-friendly approach.

---

## 9. Named Exports Workaround

`React.lazy` requires a **default export**. If a component uses a named export, use `.then()` to remap it.

```jsx
import { lazy } from 'react';

// Named export workaround
const MyModal = lazy(() =>
  import('./components/Modals').then(module => ({
    default: module.MyModal   // remap named export to default
  }))
);
```

---

## 10. Multiple Lazy Components, One Suspense

You can wrap multiple lazy components under a single `<Suspense>`. The fallback shows until **all** of them have loaded.

```jsx
import { lazy, Suspense } from 'react';

const Sidebar  = lazy(() => import('./Sidebar'));
const MainFeed = lazy(() => import('./MainFeed'));
const Widgets  = lazy(() => import('./Widgets'));

function HomePage() {
  return (
    <Suspense fallback={<p>Loading layout...</p>}>
      <Sidebar />
      <MainFeed />
      <Widgets />
    </Suspense>
  );
}

export default HomePage;
```

If you want each to show its own fallback independently, nest separate `<Suspense>` boundaries:

```jsx
function HomePage() {
  return (
    <>
      <Suspense fallback={<p>Loading sidebar...</p>}>
        <Sidebar />
      </Suspense>

      <Suspense fallback={<p>Loading feed...</p>}>
        <MainFeed />
      </Suspense>
    </>
  );
}
```

---

## 11. What Happens Under the Hood

```
User visits /dashboard
        │
        ▼
React renders <Dashboard />
        │
        ▼
lazy() calls import('./pages/Dashboard')
        │
        ▼
React throws a Promise (Suspense mechanism)
        │
        ▼
<Suspense> catches Promise → renders fallback UI
        │
        ▼
Chunk downloads from server (.chunk.js file)
        │
        ▼
Promise resolves → React re-renders <Dashboard />
```

Webpack (or Vite) sees `import('./pages/Dashboard')` at **build time** and automatically creates a separate chunk file for it.

---

## 12. Quick Reference Summary

```jsx
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

// 1. Create lazy component
const MyPage = lazy(() => import('./MyPage'));

// 2. Render with Suspense + ErrorBoundary
function App() {
  return (
    <ErrorBoundary fallback={<p>Failed to load.</p>}>
      <Suspense fallback={<p>Loading...</p>}>
        <MyPage />
      </Suspense>
    </ErrorBoundary>
  );
}
```

---

## 13. Common Mistakes to Avoid

| Mistake | Fix |
|---------|-----|
| Using `React.lazy` with named exports | Use `.then(m => ({ default: m.MyComponent }))` |
| Forgetting `<Suspense>` | Always wrap lazy components in `<Suspense>` |
| No Error Boundary | Network can fail — always add one |
| Putting `lazy()` inside a component | Define it **outside** the component function |
| Lazy loading tiny components | Only use for genuinely heavy components |

---

## 14. Practice Exercise

Create a simple app with three pages (`Home`, `About`, `Contact`) where:

1. Each page component is in its own file with a `default export`
2. All three are lazy-loaded using `React.lazy()`
3. Navigation is handled by `react-router-dom`
4. A loading spinner shows between route transitions
5. An Error Boundary wraps the whole thing

**Bonus:** Open the browser Network tab and verify that each page's chunk only downloads when you navigate to it.

---

*Notes prepared for classroom use — React Lazy Loading (Functional Components)*
