import Link from "next/link";
export default function NotFound() {
  return <div className="wrap inner"><header className="page-head"><h1>Page not found</h1><p>The address may have changed. Use the menu or search, or go to the <Link href="/">homepage</Link>.</p></header></div>;
}
