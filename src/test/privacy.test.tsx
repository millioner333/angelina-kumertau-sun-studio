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

  it("shows confirmed operator data with the confirmed e-mail and no invented registration number", async () => {
    const { container } = await renderPrivacy();
    const text = container.textContent ?? "";

    expect(text).toContain("Кожаров Артём Игоревич");
    expect(text).toContain("Карла Маркса, 29");
    expect(text).toContain("8 (927) 949-91-77");
    expect(text).toContain("millioner333kai@gmail.com");
    expect(container.querySelector('a[href="mailto:millioner333kai@gmail.com"]')).not.toBeNull();

    expect(text).not.toMatch(/\d{15}/);
  });

  it("identifies the operator by INN without a postal address row or unfilled markers", async () => {
    const { container } = await renderPrivacy();
    const text = container.textContent ?? "";

    expect(text).toContain("ИНН");
    expect(text).not.toContain("Почтовый адрес оператора");
    expect(text).not.toContain("не указан — будет добавлен после уточнения");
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
