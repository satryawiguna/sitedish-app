// Root ESLint config for monorepo
// Individual apps and packages have their own configs
export default [
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.next/**",
      "**/.turbo/**",
      "**/build/**",
      "**/coverage/**",
      "pnpm-lock.yaml",
      "**/.env*",
    ],
  },
];
