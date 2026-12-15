import { Outlet, Link, createRootRoute, HeadContent } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Hammad Akram — Analytics Engineer" },
      { name: "description", content: "Portfolio of Hammad Akram — Analytics Engineer specializing in Power BI, Microsoft Fabric, and Azure Data Engineering." },
      { name: "author", content: "Hammad Akram" },
      { property: "og:title", content: "Hammad Akram — Analytics Engineer" },
      { property: "og:description", content: "Power BI, Microsoft Fabric, and Azure dashboards & data pipelines." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Hammad Akram — Analytics Engineer" },
      { name: "twitter:description", content: "Power BI, Microsoft Fabric, and Azure dashboards & data pipelines." },
    ],
    links: [
      { rel: "icon", type: "image/jpeg", href: "/favicon.jpg" },
      { rel: "apple-touch-icon", href: "/favicon.jpg" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

// This is a client-only app mounted into #root (see index.html), so the shell must not
// render its own <html>/<head>/<body>. Doing so makes React take over document.body and
// sends React's event lookup into an endless loop when a dialog portals to the body.
function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HeadContent />
      {children}
    </>
  );
}

function RootComponent() {
  return <Outlet />;
}
