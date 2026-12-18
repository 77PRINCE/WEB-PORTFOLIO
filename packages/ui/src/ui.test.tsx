// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MediaImage } from "./primitives/MediaImage";

describe("MediaImage", () => {
  it("renders a reserved empty media slot when src is null", () => {
    render(
      <MediaImage
        media={{
          src: null,
          alt: "Portrait slot for Mukete Princewill Yome",
          decorative: false,
          aspectRatio: "3:4",
          focalX: 50,
          focalY: 20,
          slotLabel: "PORTRAIT · 3:4",
        }}
      />,
    );
    expect(screen.getByText("PORTRAIT · 3:4")).toBeTruthy();
  });

  it("renders an eager high-priority image when src is provided and priority=true", () => {
    const { container } = render(
      <MediaImage
        priority={true}
        media={{
          src: "/logo.webp",
          alt: "Tech with Princewill monogram",
          decorative: false,
          aspectRatio: "1:1",
          width: 224,
          height: 224,
          focalX: 50,
          focalY: 50,
        }}
      />,
    );
    const img = container.querySelector("img");
    expect(img).toBeTruthy();
    expect(img?.getAttribute("loading")).toBe("eager");
    expect(img?.getAttribute("fetchpriority")).toBe("high");
  });
});
