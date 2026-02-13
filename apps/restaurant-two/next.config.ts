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
    "@mui/x-data-grid": {
      transform: "@mui/x-data-grid/{{member}}",
    },
    "lodash-es": {
      transform: "lodash-es/{{member}}",
    },
  },
};

export default nextConfig;
