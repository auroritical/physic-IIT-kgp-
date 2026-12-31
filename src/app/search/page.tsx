import type { Metadata } from "next";
import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";
import { searchIndex } from "@/content/site";
export const metadata: Metadata = { title: "Search", robots: { index: false } };
export default function Search() {
  return <div className="wrap inner"><Suspense fallback={<header className="page-head"><h1>Search</h1></header>}><SearchResults index={searchIndex} /></Suspense></div>;
}
