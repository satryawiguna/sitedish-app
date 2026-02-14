/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@sitedish/shared-types",
    "@sitedish/shared-constants",
    "@sitedish/shared-hooks",
    "@sitedish/shared-utils",
  ],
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
