import { beforeEach, describe, expect, it } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import i18n from "../../src/i18n";
import App from "../../src/App";
import { Hero } from "../../src/sections/Hero";
import { About } from "../../src/sections/About";
import { Experience } from "../../src/sections/Experience";
import { Skills } from "../../src/sections/Skills";
import { Projects } from "../../src/sections/Projects";
import { Contact } from "../../src/sections/Contact";
import { NavBar } from "../../src/components/NavBar";

// Heading key per section; the rendered heading must equal the translation.
const sections = [
  { name: "Hero", Component: Hero, titleKey: "hero.title" },
  { name: "About", Component: About, titleKey: "about.title" },
  { name: "Experience", Component: Experience, titleKey: "experience.title" },
  { name: "Skills", Component: Skills, titleKey: "skills.title" },
  { name: "Projects", Component: Projects, titleKey: "projects.title" },
  { name: "Contact", Component: Contact, titleKey: "contact.title" },
];

beforeEach(async () => {
  await act(() => i18n.changeLanguage("en"));
});

describe.each(["en", "fi"])("sections in %s", (lng) => {
  it.each(sections)("$name renders its translated title", async ({ Component, titleKey }) => {
    await act(() => i18n.changeLanguage(lng));
    render(<Component />);
    const expected = i18n.t(titleKey, { lng });
    expect(expected).not.toBe(titleKey);
    expect(screen.getAllByText(expected).length).toBeGreaterThan(0);
  });
});

describe("navigation", () => {
  it("nav links point to existing section ids", () => {
    const { container } = render(<App />);
    const nav = within(screen.getByRole("navigation"));
    const links = nav.getAllByRole("link");
    expect(links.length).toBe(5);
    for (const link of links) {
      const id = link.getAttribute("href")!.replace(/^#/, "");
      expect(id).not.toBe("");
      const target = container.querySelector(`#${id}`);
      expect(target, `section #${id}`).not.toBeNull();
      expect(target!.tagName).toBe("SECTION");
    }
  });

  it("language switch changes visible text", async () => {
    render(<App />);
    const user = userEvent.setup();
    const aboutEn = i18n.t("nav.about", { lng: "en" });
    const aboutFi = i18n.t("nav.about", { lng: "fi" });
    expect(aboutEn).not.toBe(aboutFi);
    expect(within(screen.getByRole("navigation")).getByText(aboutEn)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: new RegExp(`^${i18n.t("nav.language", { lng: "en" })}`) }));
    expect(within(screen.getByRole("navigation")).getByText(aboutFi)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("fi");

    await user.click(screen.getByRole("button", { name: new RegExp(`^${i18n.t("nav.language", { lng: "fi" })}`) }));
    expect(within(screen.getByRole("navigation")).getByText(aboutEn)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });

  it("NavBar is a named export that renders", () => {
    render(
      <NavBar isMenuOpen={false} toggleMenu={() => {}} isDarkMode={false} toggleTheme={() => {}} scrollToSection={() => {}} />,
    );
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
