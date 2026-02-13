// ESLint configuration for library packages
export default [
  ...require("./base.js"),
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@sitedish/web", "@sitedish/admin"],
              message: "Internal app imports are not allowed in shared packages",
            },
          ],
        },
      ],
    },
  },
];
