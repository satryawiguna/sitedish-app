/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  modularizeImports: {
    "@mui/material": {
      transform: "@mui/material/{{kebab-case}}",
    },
    "@mui/icons-material": {
      transform: "@mui/icons-material/{{PascalCase}}",
    },
    "lodash-es": {
      transform: "lodash-es/{{member}}",
    },
  },
};

export default nextConfig;
