import { createRoot } from 'react-dom/client';
import App from './App';
import Home from "./pages/Home"; // 🚀 Imported your home hero component
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { lazy, Suspense } from 'react';

const Product = lazy(() => import('./pages/Product'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Blog = lazy(() => import('./pages/Blog'));
const Preview = lazy(() => import('./pages/preview'));
const Dashboard = lazy(() => import('./pages/Dashboard')); // 👈 1. Added lazy import for Dashboard

const container = document.getElementById('root');
const root = createRoot(container);

const Router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Master template layout container
    children: [
      {
        index: true, // 🚀 This targets exactly standard "/" and shows your typewriter/profile banner
        element: <Home />
      },
      {
        path: "products", // Sweeps away the home component and mounts the products clean
        element: (
          <Suspense fallback={<h1>loading</h1>}>
            <Product />
          </Suspense>
        )
      },
      {
        path: "products/:id",
        element: (
          <Suspense fallback={<h1>loading</h1>}>
            <Preview />
          </Suspense>
        )
      },
      {
        path: "blog",
        element: (
          <Suspense fallback={<h1>loading..</h1>}>
            <Blog />
          </Suspense>
        )
      },
      {
        path: "pricing",
        element: (
          <Suspense fallback={<h1>loading...</h1>}>
            <Pricing />
          </Suspense>
        )
      },
      {
        path: "dashboard", // 👈 2. Added the dashboard path here under the master layout child tree
        element: (
          <Suspense fallback={<h1>loading...</h1>}>
            <Dashboard />
          </Suspense>
        )
      }
    ]
  }
]);

root.render(
  <RouterProvider router={Router} />
);