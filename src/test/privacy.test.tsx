import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

async function renderPrivacy() {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: ["/privacy"] }),
  });
  await router.load();
  return render(<RouterProvider router={router} />);
}

describe("Privacy page", () => {
  it("has its own route instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/privacy");

    expect(matches.at(-1)?.routeId).toBe("/privacy");
  });

  it("shows confirmed operator data without an invented registration number or e-mail", async () => {
    const { container } = await renderPrivacy();
    const text = container.textContent ?? "";

    expect(text).toContain("Кожаров Артём Игоревич");
    expect(text).toContain("Карла Маркса, 29");
    expect(text).toContain("8 (927) 949-91-77");

    expect(text).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}/);
    expect(text).not.toMatch(/\d{15}/);
  });

  it("uses the confirmed INN 026206690993", async () => {
    const { container } = await renderPrivacy();
    expect(container.textContent).toContain("026206690993");
  });

  it("identifies the operator as self-employed, not an individual entrepreneur", async () => {
    const { container } = await renderPrivacy();
    const text = container.textContent ?? "";
    expect(text).toContain("самозанятый");
    expect(text).not.toContain("ИП Кожаров");
  });
});
