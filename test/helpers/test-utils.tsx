import React from "react";
import { render, RenderOptions } from "@testing-library/react";

// Create providers wrapper if needed (e.g., Redux, Next.js, etc.)
const AllTheProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

const customRender = (ui: React.ReactElement, options?: Omit<RenderOptions, "wrapper">) =>
  render(ui, { wrapper: AllTheProviders, ...options });

export * from "@testing-library/react";
export { customRender as render };
