/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/chhv-2026", // <--- THIS MUST MATCH YOUR IIS FOLDER NAME
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
