import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Henry Kaz homepage", () => {
  it("renders the core positioning", () => {
    render(<Home />);

    expect(screen.getByText(/Builder-operator bridging software, product, and growth/i)).toBeDefined();
    expect(screen.getByText(/Exited a genAI startup/i)).toBeDefined();
    expect(screen.getByText(/Technical range/i)).toBeDefined();
  });
});
