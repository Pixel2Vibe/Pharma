import React from "react";
import { RouterProvider, useRouter, matchRoute, Link } from "./lib/router.jsx";
import { SiteHeader } from "./layout/SiteHeader.jsx";
import { SiteFooter } from "./layout/SiteFooter.jsx";
import { Container } from "./components/Container.jsx";
import { Button } from "./components/Button.jsx";

import Home from "./pages/Home.jsx";
import Assessment from "./pages/Assessment.jsx";
import Recommendations from "./pages/Recommendations.jsx";
import Shop from "./pages/Shop.jsx";
import Category from "./pages/Category.jsx";
import Product from "./pages/Product.jsx";
import Ingredients from "./pages/Ingredients.jsx";
import IngredientDetail from "./pages/IngredientDetail.jsx";
import BatchVerification from "./pages/BatchVerification.jsx";
import Pharmacist from "./pages/Pharmacist.jsx";
import Journal from "./pages/Journal.jsx";
import Article from "./pages/Article.jsx";
import Subscription from "./pages/Subscription.jsx";
import Account from "./pages/Account.jsx";
import Transparency from "./pages/Transparency.jsx";

/**
 * The route table. Order matters only in that the first match wins; patterns
 * are specific enough that overlap isn't a concern.
 */
const ROUTES = [
  { path: "/", render: () => <Home /> },
  { path: "/assessment", render: () => <Assessment /> },
  { path: "/recommendations", render: () => <Recommendations /> },
  { path: "/shop", render: () => <Shop /> },
  { path: "/category/:slug", render: (p) => <Category slug={p.slug} /> },
  { path: "/product/:slug", render: (p) => <Product slug={p.slug} /> },
  { path: "/ingredients", render: () => <Ingredients /> },
  { path: "/ingredient/:slug", render: (p) => <IngredientDetail slug={p.slug} /> },
  { path: "/verify", render: () => <BatchVerification /> },
  { path: "/pharmacist", render: () => <Pharmacist /> },
  { path: "/journal", render: () => <Journal /> },
  { path: "/journal/:slug", render: (p) => <Article slug={p.slug} /> },
  { path: "/subscription", render: () => <Subscription /> },
  { path: "/account", render: () => <Account /> },
  { path: "/transparency", render: () => <Transparency /> },
];

function NotFound() {
  return (
    <Container className="py-20 md:py-32">
      <p className="font-body text-xs uppercase tracking-wider text-ink-500">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink-900">
        This page hasn&rsquo;t been formulated.
      </h1>
      <p className="mt-4 max-w-md font-body text-lg text-ink-700">
        The address you followed doesn&rsquo;t lead anywhere. Everything we make
        is accounted for on the pages below.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button as={Link} href="/" variant="primary" size="lg">
          Return home
        </Button>
        <Button as={Link} href="/shop" variant="secondary" size="lg">
          Browse the range
        </Button>
      </div>
    </Container>
  );
}

function Outlet() {
  const { path } = useRouter();
  for (const route of ROUTES) {
    const params = matchRoute(route.path, path);
    if (params) return route.render(params);
  }
  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-paper-50">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </RouterProvider>
  );
}
