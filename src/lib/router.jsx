import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

/**
 * A dependency-free hash router.
 *
 * URLs look like `#/product/magnesium-glycinate`. Hash routing keeps the whole
 * site in a single static bundle (no server rewrites), so it deploys anywhere
 * and the back button, refresh, and deep links all work.
 */
const RouterContext = createContext(null);

function readPath() {
  const raw = window.location.hash.replace(/^#/, "");
  const [path] = raw.split("?");
  return path || "/";
}

/** Read the query string of the current hash (e.g. `#/verify?lot=A-1`). */
export function getQuery() {
  const raw = window.location.hash.replace(/^#/, "");
  const query = raw.split("?")[1] || "";
  return new URLSearchParams(query);
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(readPath());

  useEffect(() => {
    const onChange = () => {
      setPath(readPath());
      // Editorial pages are long; always return to the top on navigation.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((to) => {
    if (readPath() === to) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    window.location.hash = to;
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within <RouterProvider>");
  return ctx;
}

/**
 * Link — renders a real anchor so middle-click / open-in-new-tab behave, while
 * still routing through the hash.
 */
export function Link({ href, className, children, onClick, ...props }) {
  const { navigate } = useRouter();
  return (
    <a
      href={`#${href}`}
      className={className}
      onClick={(e) => {
        // Let modified clicks fall through to the browser (new tab, etc.).
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onClick?.(e);
        navigate(href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

/**
 * Match a path against a pattern with `:param` segments.
 * Returns a params object on match, or null.
 */
export function matchRoute(pattern, path) {
  const pp = pattern.split("/").filter(Boolean);
  const ap = path.split("/").filter(Boolean);
  if (pp.length !== ap.length) return null;
  const params = {};
  for (let i = 0; i < pp.length; i++) {
    if (pp[i].startsWith(":")) {
      params[pp[i].slice(1)] = decodeURIComponent(ap[i]);
    } else if (pp[i] !== ap[i]) {
      return null;
    }
  }
  return params;
}
