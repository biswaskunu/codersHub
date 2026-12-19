import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import AppRoutes from "./AppRoutes";
import { THEME_STORAGE_KEY } from "./hooks/useTheme";

function renderAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe("AppRoutes", () => {
  it("shows a real 404 page for removed or unknown routes", () => {
    renderAt("/snippets");
    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });

  it("loads the roadmap area", async () => {
    renderAt("/roadmaps");
    expect(
      await screen.findByRole("heading", { name: /choose a path/i }),
    ).toBeInTheDocument();
  });

  it("loads the planned multiplayer playground", async () => {
    renderAt("/playground");
    expect(
      await screen.findByRole("heading", {
        name: /knowledge is better under pressure/i,
      }),
    ).toBeInTheDocument();
  });

  it("toggles and persists the theme across routes", () => {
    renderAt("/");
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to light theme" }),
    );
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    ).toBeInTheDocument();
  });
});
