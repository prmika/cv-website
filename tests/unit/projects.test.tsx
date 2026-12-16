import { beforeEach, describe, expect, it } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import i18n from "../../src/i18n";
import { Projects } from "../../src/sections/Projects";

const STATIC_TITLES = ["projectDiary", "homeAutomation", "QuestionsApp", "personalWebsite"];

beforeEach(async () => {
  await act(() => i18n.changeLanguage("en"));
  document.body.style.overflow = "";
});

const openDialog = async () => {
  const user = userEvent.setup();
  render(<Projects />);
  const trigger = screen.getByRole("button", { name: /Tax Helper/ });
  await user.click(trigger);
  return { user, trigger };
};

describe("project cards", () => {
  it("Tax Helper card is a button with an accessible name", () => {
    render(<Projects />);
    const trigger = screen.getByRole("button", { name: "Tax Helper: view details" });
    expect(trigger).toHaveAttribute("type", "button");
    expect(screen.getByText("View details")).toBeInTheDocument();
  });

  it("static cards are not buttons and have no affordance", () => {
    render(<Projects />);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    for (const id of STATIC_TITLES) {
      const title = i18n.t(`projects.items.${id}.title`);
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: new RegExp(title) })).toBeNull();
    }
    expect(screen.getAllByText("View details")).toHaveLength(1);
  });

  it("GitHub link does not open the dialog", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const link = screen.getAllByRole("link", { name: "Code" })[0];
    expect(link).toHaveAttribute("href", "https://github.com/prmika/coinmotion-transaction-helper");
    link.addEventListener("click", (e) => e.preventDefault()); // no jsdom navigation
    await user.click(link);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("project details dialog", () => {
  it("opens as a labelled modal, moves focus in and locks scroll", async () => {
    await openDialog();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleName("Tax Helper");
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
    expect(within(dialog).getByRole("button", { name: "Close project details" })).toBeInTheDocument();
    expect(within(dialog).getAllByRole("img").every((i) => i.getAttribute("alt"))).toBe(true);
  });

  it("Escape closes it, returns focus to the trigger and unlocks scroll", async () => {
    const { user, trigger } = await openDialog();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });

  it("close button and backdrop close it", async () => {
    const { user } = await openDialog();
    await user.click(screen.getByRole("button", { name: "Close project details" }));
    expect(screen.queryByRole("dialog")).toBeNull();

    await user.click(screen.getByRole("button", { name: /Tax Helper/ }));
    const backdrop = screen.getByRole("dialog").parentElement!;
    await user.click(backdrop);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("keeps focus inside while open", async () => {
    const { user } = await openDialog();
    const dialog = screen.getByRole("dialog");
    for (let i = 0; i < 12; i++) {
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
    for (let i = 0; i < 12; i++) {
      await user.tab({ shift: true });
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });

  it("repo and wiki links open in a new tab safely", async () => {
    await openDialog();
    const dialog = screen.getByRole("dialog");
    const repo = within(dialog).getByRole("link", { name: "GitHub repository" });
    const wiki = within(dialog).getByRole("link", { name: "Project wiki" });
    expect(repo).toHaveAttribute("href", "https://github.com/prmika/coinmotion-transaction-helper");
    expect(wiki).toHaveAttribute(
      "href",
      "https://github.com/prmika/coinmotion-transaction-helper/tree/main/docs/wiki",
    );
    for (const a of [repo, wiki]) {
      expect(a).toHaveAttribute("target", "_blank");
      expect(a).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it.each(["en", "fi"])("renders all content in %s", async (lng) => {
    await act(() => i18n.changeLanguage(lng));
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(screen.getByRole("button", { name: i18n.t("projects.viewDetailsFor", { lng, title: i18n.t("projects.items.taxHelper.title", { lng }) }) }));
    const dialog = screen.getByRole("dialog");
    const base = "projects.details.taxHelper";
    const tr = (k: string) => i18n.t(`${base}.${k}`, { lng });
    for (const k of ["summary", "problem", "status", "privacy", "problemTitle", "featuresTitle", "stackTitle", "highlightsTitle", "statusTitle", "privacyTitle"]) {
      expect(tr(k)).not.toBe(`${base}.${k}`);
      expect(within(dialog).getByText(tr(k))).toBeInTheDocument();
    }
    const features = i18n.t(`${base}.features`, { lng, returnObjects: true }) as string[];
    expect(features.length).toBeGreaterThan(0);
    for (const f of features) expect(within(dialog).getByText(f)).toBeInTheDocument();
    expect(within(dialog).getByText(/2026-11-25/)).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: i18n.t("projects.details.close", { lng }) })).toBeInTheDocument();
    for (const img of within(dialog).getAllByRole("img")) expect(img.getAttribute("alt")!.length).toBeGreaterThan(10);
  });
});
