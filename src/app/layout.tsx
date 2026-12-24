// Every real page is a route handler that writes its own HTML. This only frames the "not found" page.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="stylesheet" href="/media/media.css" /></head><body>{children}</body></html>;
}
