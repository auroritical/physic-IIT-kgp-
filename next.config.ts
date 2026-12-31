import type { NextConfig } from "next";
// The build writes plain files to out/, so any web server can host the site.
const config: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };
export default config;
