import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Home from "@/app/page";

describe("Truckast Landing Page", () => {
  // @happy-path
  describe("Visitor sees branded landing page", () => {
    it("renders hero section with Truckast name, headline, and CTA buttons", () => {
      render(<Home />);

      const header = document.querySelector("header")!;
      const hero = within(header);

      expect(hero.getByText("Truckast")).toBeInTheDocument();
      expect(
        hero.getByText("Smarter Logistics, Delivered")
      ).toBeInTheDocument();
      expect(hero.getByText("Get Started")).toBeInTheDocument();
      expect(hero.getByText("Learn More")).toBeInTheDocument();
    });

    it("hero section has gradient background", () => {
      render(<Home />);
      const header = document.querySelector("header");
      expect(header).toHaveClass(
        "bg-gradient-to-r",
        "from-emerald-500",
        "to-blue-500"
      );
    });
  });

  // @happy-path
  describe("Landing page has feature cards", () => {
    it("renders 3 feature cards with titles and descriptions", () => {
      render(<Home />);

      const featuresSection = document.getElementById("features")!;
      const section = within(featuresSection);

      expect(section.getByText("Smart Routing")).toBeInTheDocument();
      expect(section.getByText("Real-Time Tracking")).toBeInTheDocument();
      expect(section.getByText("Analytics Dashboard")).toBeInTheDocument();

      expect(
        section.getByText(/Optimize your delivery routes/)
      ).toBeInTheDocument();
      expect(
        section.getByText(/Monitor your fleet in real time/)
      ).toBeInTheDocument();
      expect(
        section.getByText(/Gain actionable insights/)
      ).toBeInTheDocument();
    });

    it("renders feature cards with icons", () => {
      render(<Home />);
      const svgs = document.querySelectorAll("svg[aria-hidden='true']");
      expect(svgs.length).toBeGreaterThanOrEqual(3);
    });
  });

  // @happy-path
  describe("Landing page has footer", () => {
    it("renders footer with dark background", () => {
      render(<Home />);
      const footer = document.querySelector("footer");
      expect(footer).toBeInTheDocument();
      expect(footer).toHaveClass("bg-slate-800");
    });

    it("renders footer with navigation links", () => {
      render(<Home />);
      const footer = document.querySelector("footer")!;
      const footerScope = within(footer);
      expect(footerScope.getAllByRole("link").length).toBeGreaterThanOrEqual(3);
    });

    it("renders copyright text", () => {
      render(<Home />);
      const footer = document.querySelector("footer")!;
      const footerScope = within(footer);
      const year = new Date().getFullYear();
      expect(
        footerScope.getByText(new RegExp(`${year} Truckast`))
      ).toBeInTheDocument();
    });
  });

  // @edge-case
  describe("Landing page is responsive", () => {
    it("hero CTA buttons have full-width mobile class and inline on sm+", () => {
      render(<Home />);
      const header = document.querySelector("header")!;
      const getStarted = within(header).getByText("Get Started");
      expect(getStarted).toHaveClass("w-full", "sm:w-auto");
    });

    it("feature cards grid has responsive columns", () => {
      render(<Home />);
      const featuresSection = document.getElementById("features");
      const grid = featuresSection?.querySelector(".grid");
      expect(grid).toHaveClass(
        "grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-3"
      );
    });
  });

  // @edge-case
  describe("Default Next.js content is removed", () => {
    it("does not contain Vercel logo or default Next.js content", () => {
      render(<Home />);
      expect(screen.queryByAltText("Vercel logomark")).not.toBeInTheDocument();
      expect(screen.queryByAltText("Next.js logo")).not.toBeInTheDocument();
      expect(
        screen.queryByText("To get started, edit the page.tsx file.")
      ).not.toBeInTheDocument();
    });
  });
});
