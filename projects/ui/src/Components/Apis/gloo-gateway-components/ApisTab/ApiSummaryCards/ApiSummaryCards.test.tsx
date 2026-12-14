import { cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { render } from "../../../../../test-utils/render";
import { ApiProductSummary } from "../../../../../Apis/api-types";
import { ApiSummaryGridCard } from "./ApiSummaryGridCard";
import { ApiSummaryListCard } from "./ApiSummaryListCard";

const product: ApiProductSummary = {
  id: "tracks-api",
  name: "Tracks API",
  description: "REST API for managing music tracks",
  versionsCount: 1,
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
};

afterEach(cleanup);

describe.each([
  ["grid", ApiSummaryGridCard],
  ["list", ApiSummaryListCard],
])("API summary %s card", (_name, Card) => {
  const renderCard = (apiProduct: ApiProductSummary) =>
    render(
      <MemoryRouter>
        <Card apiProduct={apiProduct} />
      </MemoryRouter>
    );

  // The card used to fall back to a stock photo on another site, which put an unrelated
  // picture on every card and broke when offline.
  it("loads nothing from another site when the product has no image", () => {
    const { container } = renderCard(product);

    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("[src], [href^='http']")).toBeNull();
    expect(container.querySelector("svg[aria-hidden='true']")).not.toBeNull();
  });

  it("shows the product's own image when it has one", () => {
    const { container } = renderCard({
      ...product,
      apiProductMetadata: { imageURL: "/images/flight-lookup.webp" },
    });

    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/images/flight-lookup.webp"
    );
    expect(container.querySelector("svg")).toBeNull();
  });
});
