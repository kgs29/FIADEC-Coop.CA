import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string, opts?: Record<string, unknown>) => (opts ? `${key}:${JSON.stringify(opts)}` : key) }),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}));

vi.mock("@/constants/env", () => ({
  PHONE: "+237 000",
  LOCATION: "Yaoundé",
  EMAIL_ADDRESS: "test@example.com",
}));

import ChatWidget from "./ChatWidget";

describe("ChatWidget", () => {
  it("is closed by default", () => {
    render(<ChatWidget />);
    expect(screen.queryByText("web_chat.welcome")).toBeNull();
  });

  it("opens the panel and shows the welcome message", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    expect(screen.getByText("web_chat.welcome")).toBeTruthy();
  });

  it("answers a quick-reply topic with a canned response", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    fireEvent.click(screen.getByText("web_chat.topic_services"));
    expect(screen.getAllByText("web_chat.topic_services").length).toBeGreaterThan(0);
    expect(screen.getByText("web_chat.reply_services")).toBeTruthy();
  });

  const ask = (text: string) => {
    fireEvent.change(screen.getByPlaceholderText("web_chat.input_placeholder"), { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: "web_chat.send" }));
  };

  it("answers unknown free-text input with the fallback response and suggestions", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    ask("zzzz qwerty");
    expect(screen.getByText("zzzz qwerty")).toBeTruthy();
    expect(screen.getByText("web_chat.reply_fallback")).toBeTruthy();
    // Les suggestions par défaut proposent les grands thèmes.
    expect(screen.getAllByText("Virements").length).toBeGreaterThan(1);
  });

  it("ignores empty and whitespace-only messages", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    ask("");
    ask("    ");
    expect(screen.queryByText("web_chat.reply_fallback")).toBeNull();
    // Seul le message de bienvenue est affiché.
    expect(screen.getAllByText("web_chat.welcome")).toHaveLength(1);
  });

  it("answers a credit question from the knowledge base", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    ask("Quel est le taux d'intérêt ?");
    expect(screen.getByText(/Les taux d'intérêt varient selon le produit/)).toBeTruthy();
    expect(screen.getByText(/Information indicative/)).toBeTruthy();
    expect(screen.queryByText("web_chat.reply_fallback")).toBeNull();
  });

  it("follows up with a suggested question", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    ask("taux d'intérêt");
    fireEvent.click(screen.getByRole("button", { name: "Frais de dossier" }));
    expect(screen.getByText(/Les frais varient selon le crédit/)).toBeTruthy();
  });

  it("opens a knowledge topic from the quick replies", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    fireEvent.click(screen.getByRole("button", { name: "Encaisser un chèque" }));
    expect(screen.getByText(/Pour encaisser un chèque à FIADEC/)).toBeTruthy();
  });

  it("shows the contact details when asked to talk to an advisor", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    ask("je veux parler à un conseiller");
    expect(screen.getByText(/test@example\.com/)).toBeTruthy();
  });

  it("closes the panel from the header close button", () => {
    render(<ChatWidget />);
    fireEvent.click(screen.getByRole("button", { name: "web_chat.open" }));
    expect(screen.getByText("web_chat.welcome")).toBeTruthy();
    // Once open, both the panel's header close button and the floating toggle
    // share the "web_chat.close" label - the header one renders first in the DOM.
    const closeButtons = screen.getAllByRole("button", { name: "web_chat.close" });
    fireEvent.click(closeButtons[0]);
    expect(screen.queryByText("web_chat.welcome")).toBeNull();
  });
});
