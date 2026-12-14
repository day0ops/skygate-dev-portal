import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ApiVersion } from "../../../Apis/api-types";
import { render } from "../../../test-utils/render";
import { GG_ApiProductDetailsPage } from "./GG_ApiProductDetailsPage";

const version = (id: string): ApiVersion => ({
  id,
  name: id,
  title: id,
  documentation: "",
  status: "published",
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
});

vi.mock("../../../Apis/gg_hooks", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useListApiProducts: () => ({
    isLoading: false,
    data: [
      {
        id: "tracks-api",
        name: "Tracks API",
        description: "",
        versionsCount: 2,
        createdAt: "2026-01-01T00:00:00Z",
        updatedAt: "2026-01-01T00:00:00Z",
      },
    ],
  }),
  useGetApiProductVersions: () => ({
    isLoading: false,
    data: [version("tracks-v1"), version("tracks-v2")],
  }),
}));

// The real content mounts the spec renderers. Only the version change matters here.
vi.mock("./ApiProductDetailsPageContent", () => ({
  ApiProductDetailsPageContent: (props: {
    selectedApiVersion: ApiVersion | null;
    onSelectedApiVersionChange: (id: string) => void;
  }) => (
    <button onClick={() => props.onSelectedApiVersionChange("tracks-v2")}>
      {props.selectedApiVersion?.id ?? "none"}
    </button>
  ),
}));

function LocationProbe() {
  const location = useLocation();
  return <output>{location.pathname + location.search}</output>;
}

afterEach(() => {
  cleanup();
});

describe("GG_ApiProductDetailsPage", () => {
  // Redoc 3 keeps the open section in the path. A section of v1 may not exist in v2,
  // and Redoc shows a 404 panel for a section path it does not know.
  it("drops the Redoc section path when the API version changes", async () => {
    render(
      <MemoryRouter
        initialEntries={["/apis/tracks-api/other/listtracks?v=tracks-v1&tab=spec"]}
      >
        <Routes>
          <Route path="/apis/:id/*" element={<GG_ApiProductDetailsPage />} />
        </Routes>
        <LocationProbe />
      </MemoryRouter>
    );
    expect(screen.getByRole("status").textContent).toBe(
      "/apis/tracks-api/other/listtracks?v=tracks-v1&tab=spec"
    );

    fireEvent.click(screen.getByRole("button", { name: "tracks-v1" }));

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe(
        "/apis/tracks-api?v=tracks-v2&tab=spec"
      )
    );
    expect(screen.getByRole("button").textContent).toBe("tracks-v2");
  });
});
