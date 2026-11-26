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

  // Confirmed by the site owner: studio name, address, phone. OGRNIP and e-mail
  // are deliberately left unfilled until they are confirmed — update this test
  // only after the owner supplies the real values.
  it("shows confirmed contact data and no invented OGRNIP or e-mail", async () => {
    const { container } = await renderPrivacy();
    const text = container.textContent ?? "";

    expect(text).toContain("ИП Кожаров Артём Игоревич");
    expect(text).toContain("Карла Маркса, 29");
    expect(text).toContain("8 (927) 949-91-77");

    expect(text).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}/);
    expect(text).not.toMatch(/\d{15}/);
  });
});
