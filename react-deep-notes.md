# React — Deep Class Notes

**Topic:** React Fundamentals, SPA, Virtual DOM, Tooling & Key Comparisons  
**Level:** Beginner to Intermediate  

---

## Table of Contents

1. [What is React?](#1-what-is-react)
2. [What is a SPA and How Does it Work?](#2-what-is-a-spa-and-how-does-it-work)
3. [SPA vs Multi-Page Application (MPA)](#3-spa-vs-multi-page-application-mpa)
4. [React Use Cases](#4-react-use-cases)
5. [DOM vs Virtual DOM](#5-dom-vs-virtual-dom)
6. [Mount vs Render](#6-mount-vs-render)
7. [Component vs Element](#7-component-vs-element)
8. [State vs Props](#8-state-vs-props)
9. [Controlled vs Uncontrolled Components](#9-controlled-vs-uncontrolled-components)
10. [useEffect vs useLayoutEffect](#10-useeffect-vs-uselayouteffect)
11. [Vite vs Create React App (CRA)](#11-vite-vs-create-react-app-cra)
12. [React vs Vanilla JavaScript](#12-react-vs-vanilla-javascript)
13. [React vs Angular vs Vue](#13-react-vs-angular-vs-vue)
14. [Key Terms Glossary](#14-key-terms-glossary)

---

## 1. What is React?

React is an **open-source JavaScript library** built by Facebook (Meta) in 2013 for building **user interfaces**. It is not a full framework — it handles only the **View layer** of an application (the "V" in MVC).

### Core Philosophy

- **Component-Based:** UIs are broken into small, reusable, independent pieces called components
- **Declarative:** You describe *what* the UI should look like for a given state — React figures out *how* to update the DOM
- **Unidirectional Data Flow:** Data flows in one direction — from parent to child via props

### Imperative vs Declarative (Important Concept)

```js
// IMPERATIVE (Vanilla JS) — you describe HOW to do it
const btn = document.createElement('button');
btn.textContent = 'Click me';
btn.style.color = 'blue';
document.body.appendChild(btn);

// DECLARATIVE (React) — you describe WHAT you want
function MyButton() {
  return <button style={{ color: 'blue' }}>Click me</button>;
}
```

> **Key Insight:** In React, you never touch the DOM directly. You update **state**, and React updates the DOM for you.

### React is Just a Library — Not a Full Framework

| What React Gives You | What You Choose Separately |
|---|---|
| Component system | Routing (React Router) |
| State management (useState) | Global state (Redux, Zustand) |
| Virtual DOM | HTTP calls (Axios, fetch) |
| JSX syntax | Form handling (React Hook Form) |
| Hooks | Styling (Tailwind, CSS Modules) |

---

## 2. What is a SPA and How Does it Work?

### Traditional Website (Multi-Page)

Every time a user clicks a link, the browser:
1. Sends a request to the server
2. Server returns a **brand new HTML page**
3. Browser discards the current page and renders the new one
4. The screen flashes/reloads

```
User clicks "About" link
        │
        ▼
Browser → GET /about → Server
        │
        ▼
Server returns full about.html
        │
        ▼
Browser dumps current page, renders new HTML
        │
        ▼
Full page reload (flash, scroll resets, state lost)
```

### Single Page Application (SPA)

A SPA loads **one HTML file** once. After that, JavaScript intercepts all navigation and dynamically swaps content without ever reloading the page.

```
Browser loads index.html ONCE
        │
        ▼
React app boots, takes control of the page
        │
        ▼
User clicks "About" link
        │
        ▼
React Router intercepts click (no browser request)
        │
        ▼
React swaps out components in memory
        │
        ▼
URL changes (history API), new content renders
        │
        ▼
No reload, no flash, instant transition
```

### The Single HTML File

When you open any React app, the `index.html` contains just this:

```html
<!DOCTYPE html>
<html>
  <head><title>My App</title></head>
  <body>
    <div id="root"></div>          <!-- React mounts here -->
    <script src="bundle.js"></script>
  </body>
</html>
```

React injects all the UI inside `<div id="root">`. Everything you see — navigation, pages, modals — is rendered by JavaScript inside this single div.

### How Routing Works in a SPA

React Router uses the browser's **History API** (`pushState`) to:
- Change the URL in the address bar
- Without making any server request
- React listens to URL changes and swaps components

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const Home    = lazy(() => import('./pages/Home'));
const About   = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/about"   element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

> **Note:** `<Link>` never causes a page reload. `<a href>` does. Always use `<Link>` in React Router.

---

## 3. SPA vs Multi-Page Application (MPA)

| Feature | SPA (React) | MPA (Traditional) |
|---|---|---|
| Initial load | Slower (downloads JS bundle) | Faster (just HTML) |
| Subsequent navigation | Very fast (no reload) | Slow (full page reload each time) |
| User experience | App-like, smooth transitions | Website-like, page flashes |
| SEO (out of the box) | Poor (content in JS) | Excellent (server sends full HTML) |
| State preservation | State survives navigation | State lost on every reload |
| Server load | Low (server just serves static files) | High (server renders every page) |
| Scroll position | Must manage manually | Browser handles automatically |
| Back/forward button | Needs React Router setup | Works natively |
| Best for | Web apps, dashboards, tools | Blogs, e-commerce, content sites |

### When SPA Wins

- User spends a long time on the site (Gmail, Trello, Figma)
- Lots of interaction — forms, filters, real-time updates
- App-like experience is the goal
- You have an API backend returning JSON

### When MPA Wins

- SEO is critical (news sites, blogs, product pages)
- Content is mostly static
- First load speed is the top priority
- Most users visit only one or two pages

### The SEO Problem with SPA — and the Fix

Search engines struggle with SPAs because the content is not in the initial HTML — it loads via JavaScript. Googlebots may not execute JS properly.

**Solutions:**
- **Next.js** — React framework with Server Side Rendering (SSR)
- **Gatsby** — React framework with Static Site Generation (SSG)
- **React Helmet** — manage `<title>` and `<meta>` tags per route

---

## 4. React Use Cases

### Where React Excels

| Use Case | Example Products |
|---|---|
| Admin dashboards | Internal tools, analytics platforms |
| Social media feeds | Facebook, Instagram web |
| Collaborative tools | Notion, Figma, Linear |
| E-commerce frontends | Shopify storefronts |
| Real-time applications | Chat apps, live feeds |
| SaaS web applications | CRMs, project management tools |
| Mobile apps | React Native (same concepts, different renderer) |
| Progressive Web Apps (PWA) | Offline-capable web apps |

### Where React May Not Be the Best Fit

| Use Case | Better Option |
|---|---|
| Simple static blog | Plain HTML / Markdown / Jekyll |
| SEO-heavy content site | Next.js (React + SSR) or Astro |
| Tiny script on one page | Vanilla JS |
| Desktop application | Electron (but can use React inside) |

---

## 5. DOM vs Virtual DOM

This is one of the most important concepts to understand deeply.

### What is the DOM?

The **Document Object Model (DOM)** is the browser's in-memory tree representation of your HTML page. Every tag is a node in this tree.

```html
<div id="app">
  <h1>Hello</h1>
  <p>World</p>
</div>
```

```
Document
  └── div#app
        ├── h1  → "Hello"
        └── p   → "World"
```

### Why Direct DOM Manipulation is Slow

When you use `document.getElementById` and change something, the browser:
1. Recalculates the layout (**Reflow**)
2. Repaints pixels on screen (**Repaint**)
3. This is expensive — especially if done repeatedly or for large trees

```js
// This forces the browser to reflow/repaint 1000 times
for (let i = 0; i < 1000; i++) {
  document.getElementById('counter').textContent = i;
}
```

### What is the Virtual DOM?

The **Virtual DOM (VDOM)** is a lightweight **JavaScript object** — a plain JS copy of the real DOM tree kept in memory by React.

```js
// The real DOM node <h1>Hello</h1>
// React's VDOM representation of it:
{
  type: 'h1',
  props: { children: 'Hello' },
  key: null,
  ref: null
}
```

### How React Uses the Virtual DOM — The Reconciliation Process

```
State changes in your component
        │
        ▼
React builds a NEW Virtual DOM tree
        │
        ▼
React DIFFS the new VDOM against the previous VDOM
(finds exactly what changed — this is "Reconciliation")
        │
        ▼
React computes the minimum set of real DOM changes needed
        │
        ▼
React applies ONLY those changes to the real DOM (called "Commit Phase")
        │
        ▼
Browser repaints only the changed pixels
```

### Practical Example

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count: {count}</h1>       {/* Only this text changes */}
      <p>This never changes</p>     {/* React knows to skip this */}
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
```

When you click `+1`:
- React updates the VDOM
- Diffs: only the text inside `<h1>` changed
- Updates: only that one text node in the real DOM
- The `<p>` and `<button>` are untouched

### DOM vs Virtual DOM — Summary

| Aspect | Real DOM | Virtual DOM |
|---|---|---|
| Lives in | Browser memory | JavaScript memory (React) |
| Type | Browser API object | Plain JavaScript object |
| Manipulation cost | Expensive (triggers reflow/repaint) | Cheap (plain object operations) |
| Updated by | You (vanilla JS) or React (commit phase) | React (on every state change) |
| Direct access | `document.getElementById()` | React handles it internally |
| Purpose | Actually renders pixels on screen | Used to calculate minimal DOM changes |

> **Key Insight:** React never uses the VDOM to render — the VDOM is just a calculation tool. The real DOM always renders. The VDOM just makes those real DOM updates smarter and minimal.

---

## 6. Mount vs Render

Students often confuse these two terms. They are different things.

### Render

**Rendering** means React **calling your component function** and computing what the UI should look like. It produces a description of the UI (a VDOM tree). It does NOT touch the real DOM.

```jsx
function Greeting({ name }) {
  console.log('Rendering!');   // Called every time React renders this component
  return <h1>Hello, {name}</h1>;
}
```

React renders a component when:
- The component first appears
- Its **state** changes (`useState` setter called)
- Its **parent re-renders** (and passes new props)
- `useContext` value changes

### Mount

**Mounting** means React **inserting the component's output into the real DOM** for the first time. It happens only **once** per component instance — when the component first appears on screen.

```
MOUNT = first render + attaching to real DOM + running useEffect (with [])
```

### Lifecycle Using Hooks

```jsx
import { useState, useEffect } from 'react';

function UserCard({ userId }) {
  const [user, setUser] = useState(null);

  // Runs ONCE when the component mounts
  useEffect(() => {
    console.log('Component mounted!');
    fetchUser(userId).then(data => setUser(data));

    // Cleanup runs when the component UNMOUNTS
    return () => {
      console.log('Component unmounted! Cleanup here.');
    };
  }, []);  // Empty array = only on mount

  // Runs every time userId prop changes (re-render with new prop)
  useEffect(() => {
    console.log('userId changed, fetching new user...');
    fetchUser(userId).then(data => setUser(data));
  }, [userId]);  // Dependency array

  console.log('Rendering!');  // Runs on every render

  return <div>{user?.name}</div>;
}
```

### The Full Lifecycle Timeline

```
1. RENDER     → React calls the component function, builds VDOM
2. COMMIT      → React updates the real DOM (if anything changed)
3. MOUNT       → First commit only — component appears in DOM
                 useEffect(() => {...}, []) runs after paint
4. RE-RENDER   → State or props change → React calls function again
5. RE-COMMIT   → React diffs and applies minimal DOM changes
6. UNMOUNT     → Component removed from DOM
                 useEffect cleanup functions run
```

### Mount vs Render — Summary

| Aspect | Render | Mount |
|---|---|---|
| What it means | React calls your component function | Component's output is added to the real DOM |
| How many times | Many — every state/prop change | Once per component instance |
| Touches real DOM? | No | Yes |
| Hook that runs | (the function body itself) | `useEffect(() => {}, [])` |
| Cleanup | — | Return function from useEffect |

> **Common Mistake:** Students think "render" = "update the screen". It does not. Render = React computing the UI description. The DOM update is a separate phase called commit.

---

## 7. Component vs Element

Another pair that students confuse.

### Component

A **component** is a **function** (or class) that returns JSX. It is a blueprint.

```jsx
// This is a COMPONENT — a function/blueprint
function Button({ label }) {
  return <button>{label}</button>;
}
```

### Element

An **element** is what you get when you **use** a component or write JSX. It is a plain object describing what to render.

```jsx
// This is an ELEMENT — a plain JS object created by JSX
const myElement = <Button label="Click me" />;

// JSX compiles to:
const myElement = React.createElement(Button, { label: 'Click me' });

// Which is just this plain object:
{
  type: Button,       // reference to the function
  props: { label: 'Click me' },
  key: null,
  ref: null
}
```

| Aspect | Component | Element |
|---|---|---|
| What it is | A function | A plain JavaScript object |
| Created by | `function MyComp() {...}` | `<MyComp />` or `React.createElement()` |
| Reused? | Yes — the blueprint | New one created each render |
| Contains logic? | Yes | No — just a description |

---

## 8. State vs Props

| Aspect | State | Props |
|---|---|---|
| What it is | Internal data owned by the component | Data passed from parent to child |
| Who controls it | The component itself | The parent component |
| Mutable? | Yes — via `setState` / `useState` setter | No — read-only inside the child |
| When it changes | On user interaction, API call, timer | When parent re-renders with new value |
| Triggers re-render? | Yes | Yes (if new value) |

```jsx
import { useState } from 'react';

// PARENT — owns state, passes it as props
function Parent() {
  const [count, setCount] = useState(0);   // state lives here

  return (
    <Child
      count={count}                        // prop — passed down
      onIncrement={() => setCount(c => c + 1)}  // prop — callback
    />
  );
}

// CHILD — receives props, cannot modify them directly
function Child({ count, onIncrement }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>+1</button>
    </div>
  );
}
```

> **Rule:** Data flows **down** (props). Events flow **up** (callback props). This is called "lifting state up".

---

## 9. Controlled vs Uncontrolled Components

Applies mainly to form inputs.

### Uncontrolled Component

The DOM manages the input value. React does not know what is in it. You read it using a `ref`.

```jsx
import { useRef } from 'react';

function UncontrolledForm() {
  const inputRef = useRef();

  const handleSubmit = () => {
    alert(inputRef.current.value);  // read from DOM directly
  };

  return (
    <>
      <input ref={inputRef} type="text" />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
```

### Controlled Component

React state controls the input value. Every keystroke updates state, and state drives the displayed value.

```jsx
import { useState } from 'react';

function ControlledForm() {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    alert(name);  // already in state
  };

  return (
    <>
      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
```

| Aspect | Controlled | Uncontrolled |
|---|---|---|
| Value managed by | React state | DOM |
| How to read value | From state | Via `ref.current.value` |
| Validation timing | On every keystroke | On submit |
| Instant feedback | Easy | Hard |
| Code verbosity | More | Less |
| Recommended for | Most cases | Simple/legacy forms |

---

## 10. useEffect vs useLayoutEffect

Both run after render but at different times in the browser's cycle.

```
React renders component
        │
        ▼
React commits changes to real DOM
        │
        ▼
useLayoutEffect runs HERE (synchronous — before browser paints)
        │
        ▼
Browser paints pixels on screen
        │
        ▼
useEffect runs HERE (asynchronous — after browser paints)
```

### useEffect (default choice — 99% of cases)

Runs **after** the browser has painted. Non-blocking. Good for:
- API calls / data fetching
- Subscriptions (websockets, event listeners)
- Timers
- Logging and analytics

```jsx
useEffect(() => {
  fetch('/api/users')
    .then(res => res.json())
    .then(data => setUsers(data));
}, []);
```

### useLayoutEffect (rare — use only when needed)

Runs **before** the browser paints. Blocking. Good for:
- Reading/measuring DOM dimensions immediately after render
- Preventing visual flicker when you must update the DOM before the user sees it

```jsx
import { useLayoutEffect, useRef, useState } from 'react';

function Tooltip() {
  const ref = useRef();
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    // Read the width BEFORE the browser paints — no flicker
    setWidth(ref.current.offsetWidth);
  }, []);

  return <div ref={ref}>Width is {width}px</div>;
}
```

| Aspect | useEffect | useLayoutEffect |
|---|---|---|
| Runs | After browser paint | Before browser paint |
| Blocking? | No | Yes |
| Risk | Slight delay in side effects | Can delay paint (bad if slow) |
| Use for | Data fetching, subscriptions | DOM measurements, prevent flicker |
| SSR compatible? | Yes | No (no DOM on server) |
| Use how often? | Default choice | Only when useEffect causes flicker |

---

## 11. Vite vs Create React App (CRA)

Both are tools to **scaffold and build** a React project. CRA was the standard for years. Vite is the modern replacement.

### Create React App (CRA)

Released by Facebook in 2016. Uses **Webpack** under the hood.

```bash
# Create with CRA
npx create-react-app my-app
cd my-app
npm start
```

**Problems with CRA:**
- Dev server starts slow (Webpack bundles everything before serving)
- Hot reload (HMR) is sluggish on large projects
- No longer actively maintained by Meta
- Heavy, opinionated, hard to customise

### Vite

Released in 2020 by Evan You (creator of Vue). Uses **native ES Modules** in development (no bundling during dev) and **Rollup** for production builds.

```bash
# Create with Vite
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

**Why Vite is Faster:**

```
CRA (Webpack) Dev Server:
  ┌─────────────────────────────────────────┐
  │  Bundle ENTIRE app first                │
  │  App.js + all imports → one big bundle  │
  │  Then serve to browser                  │
  │  Start time: 20-60 seconds on big apps  │
  └─────────────────────────────────────────┘

Vite Dev Server:
  ┌─────────────────────────────────────────┐
  │  Serve index.html immediately           │
  │  Browser requests files as needed       │
  │  Vite serves each file on demand        │
  │  No bundling during dev at all          │
  │  Start time: < 1 second always          │
  └─────────────────────────────────────────┘
```

### Comparison Table

| Feature | Vite | CRA (Webpack) |
|---|---|---|
| Dev server start | Near instant (< 1s) | Slow (10-60s on big apps) |
| Hot Module Replacement | Instant | Slow (rebundles) |
| Build tool (dev) | Native ES Modules | Webpack |
| Build tool (production) | Rollup | Webpack |
| Config flexibility | High (vite.config.js) | Low (need eject) |
| TypeScript support | Built-in | Needs setup |
| Actively maintained | Yes | No (deprecated) |
| Bundle size | Smaller | Larger |
| Plugin ecosystem | Rollup plugins + Vite plugins | Webpack loaders |
| Learning curve | Low | Low |

> **Recommendation:** Always use Vite for new React projects. CRA is effectively deprecated as of 2023.

---

## 12. React vs Vanilla JavaScript

| Aspect | React | Vanilla JS |
|---|---|---|
| DOM updates | Automatic (state → UI) | Manual (`document.getElementById`) |
| Code organization | Components (reusable) | Functions/files (manual structure) |
| State management | `useState`, `useReducer` | Plain variables + manual DOM sync |
| Complexity at scale | Manageable (component tree) | Gets messy fast |
| Learning curve | Medium | Low initially, hard at scale |
| Performance | Optimized (VDOM diffing) | Can be faster if very carefully written |
| Build tools needed | Yes (Vite/CRA) | No |
| Team collaboration | Easier (consistent patterns) | Harder (every dev does it differently) |
| Best for | Medium-to-large interactive UIs | Simple scripts, small enhancements |

```js
// Same feature in Vanilla JS vs React

// ---- VANILLA JS ----
let count = 0;
const display = document.getElementById('count');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
  count++;
  display.textContent = count;   // manual DOM sync
});

// ---- REACT ----
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
// React automatically keeps DOM in sync with state
```

---

## 13. React vs Angular vs Vue

| Feature | React | Angular | Vue |
|---|---|---|---|
| Made by | Meta (Facebook) | Google | Community (Evan You) |
| Type | UI Library | Full Framework | Progressive Framework |
| Language | JavaScript / JSX | TypeScript (mandatory) | JavaScript / SFC |
| Learning curve | Medium | Steep | Low |
| Data binding | One-way | Two-way | Two-way |
| Flexibility | High (choose your tools) | Low (opinionated) | Medium |
| Bundle size | Small | Large | Small |
| Performance | Excellent | Good | Excellent |
| Mobile | React Native | Ionic/NativeScript | Capacitor/Quasar |
| Job market | Very high demand | High demand | Growing |
| Best for | Apps of any size, flexibility | Large enterprise apps | Beginners, rapid dev |

---

## 14. Key Terms Glossary

| Term | Simple Definition |
|---|---|
| **JSX** | HTML-like syntax inside JavaScript that compiles to `React.createElement()` calls |
| **Component** | A JavaScript function that returns JSX — the building block of React UI |
| **Props** | Read-only data passed from a parent component to a child |
| **State** | Mutable internal data that belongs to a component — changing it triggers a re-render |
| **Hook** | A special function (starting with `use`) that lets functional components use React features |
| **Re-render** | React calling your component function again to compute the new UI |
| **Mount** | A component appearing in the DOM for the first time |
| **Unmount** | A component being removed from the DOM |
| **Virtual DOM** | A lightweight JS object copy of the real DOM used by React to calculate minimal updates |
| **Reconciliation** | React's process of comparing old and new VDOM trees to find what changed |
| **Diffing** | The algorithm React uses during reconciliation |
| **Commit phase** | When React applies the computed VDOM diff to the real DOM |
| **SPA** | Single Page Application — one HTML file, JS handles all navigation |
| **Bundler** | Tool that combines many JS files into fewer optimised files (Vite, Webpack) |
| **HMR** | Hot Module Replacement — updating changed modules in the browser without a full reload |
| **Code splitting** | Breaking the JS bundle into smaller chunks downloaded on demand |
| **Lifting state up** | Moving shared state to the closest common parent component |
| **Controlled component** | A form input whose value is driven by React state |
| **Ref** | A mutable object that persists across renders — used to access DOM nodes directly |

---

## Quick Revision Sheet

```
React         = JS library for building UIs (just the View layer)
SPA           = One HTML file, JS handles routing — no page reloads
Virtual DOM   = JS copy of real DOM — used to calculate minimal updates
Reconciliation = Diffing old VDOM vs new VDOM to find changes
Mount         = Component added to DOM for the first time (once)
Render        = React calling the component function (many times)
Props         = Data flows DOWN from parent to child (read-only)
State         = Internal mutable data — changing it triggers re-render
useEffect     = Runs AFTER browser paint (async, non-blocking)
useLayoutEffect = Runs BEFORE browser paint (sync, blocking)
Vite          = Modern, fast build tool using native ES Modules
CRA           = Old build tool using Webpack — effectively deprecated
```

---

*Notes prepared for classroom use — React Fundamentals & Comparisons*
