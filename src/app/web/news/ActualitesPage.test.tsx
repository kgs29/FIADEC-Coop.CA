import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

import ActualitesPage from "./ActualitesPage";

describe("ActualitesPage", () => {
  it("shows the Fongo Tongo general meeting notice and its poster", () => {
    render(<ActualitesPage />);

    expect(screen.getByRole("heading", { name: "news_event_title" })).toBeTruthy();
    expect(screen.getByText("news_event_date")).toBeTruthy();
    expect(screen.getByText("news_event_location")).toBeTruthy();
    expect(screen.getByAltText("news_event_poster_alt")).toBeTruthy();
    expect(screen.getAllByRole("link", { name: "news_event_open_poster" }).length).toBeGreaterThan(0);
  });
});
