// ESLint configuration for Next.js applications
export default [
  ...require("./base.js"),
  {
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
    },
  },
];
