{
  "preset": "ts-jest",
  "testEnvironment": "jsdom",
  "roots": ["<rootDir>/.."],
  "testMatch": ["**/__tests__/**/*.ts?(x)", "**/?(*.)+(spec|test).ts?(x)"],
  "moduleFileExtensions": ["ts", "tsx", "js", "jsx", "json"],
  "collectCoverageFrom": [
    "apps/**/src/**/*.{ts,tsx}",
    "shared/**/src/**/*.{ts,tsx}",
    "!**/*.d.ts",
    "!**/node_modules/**",
    "!**/dist/**"
  ],
  "moduleNameMapper": {
    "^@sitedish/shared-types$": "<rootDir>/../shared/types/src",
    "^@sitedish/shared-hooks$": "<rootDir>/../shared/hooks/src",
    "^@sitedish/shared-constants$": "<rootDir>/../shared/constants/src",
    "^@sitedish/shared-utils$": "<rootDir>/../shared/utils/src",
    "^@/(.*)$": "<rootDir>/../apps/web/src/$1"
  },
  "setupFilesAfterEnv": ["<rootDir>/setup/jest.setup.ts"],
  "transform": {
    "^.+\\.tsx?$": ["ts-jest", {
      "tsconfig": {
        "jsx": "react-jsx"
      }
    }]
  }
}
