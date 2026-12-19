import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import LandingPage from "./LandingPage";

describe("LandingPage", () => {
  it("introduces Coder’s Hub and exposes only its two main destinations", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>,
    );
    expect(
      screen.getByRole("heading", { name: /make room for better thinking/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /enter the playground/i }),
    ).toHaveAttribute("href", "/playground");
    expect(
      screen.getAllByRole("link", { name: /explore roadmaps/i })[0],
    ).toHaveAttribute("href", "/roadmaps");
    expect(screen.queryByText(/snippets/i)).not.toBeInTheDocument();
  });
});
