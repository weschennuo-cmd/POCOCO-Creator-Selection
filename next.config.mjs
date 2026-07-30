/** @type {import('next').NextConfig} */
const githubPages = process.env.GITHUB_ACTIONS === "true";
const repositoryPath = "/POCOCO-Creator-Selection";

const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: githubPages ? repositoryPath : "",
  assetPrefix: githubPages ? repositoryPath : "",
  trailingSlash: true
};

export default nextConfig;