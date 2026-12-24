import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";

const answers = {
  "https://swapi.dev/api/planets/?page=1": {
    next: "https://swapi.dev/api/planets/?page=2",
    results: [{ name: "Tatooine", population: "200000", terrain: "desert" }],
  },
  "https://swapi.dev/api/planets/?page=2": {
    next: null,
    results: [{ name: "Geonosis", population: "100000000000", terrain: "rock" }],
  },
  "https://swapi.dev/api/people/": {
    next: null,
    results: [{ name: "Luke Skywalker", gender: "male", birth_year: "19BBY" }],
  },
};

const openPage = (answer) => {
  vi.stubGlobal("fetch", vi.fn(answer));
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>
  );
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("shows planets page by page, then people", async () => {
  openPage(async (url) => Response.json(answers[url]));
  const user = userEvent.setup();

  await screen.findByRole("heading", { name: "Tatooine" });
  expect(screen.getByText("Terrain - desert")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Previous Page" }).disabled).toBe(true);

  await user.click(screen.getByRole("button", { name: "Next page" }));
  await screen.findByRole("heading", { name: "Geonosis" });
  expect(screen.queryByText("Tatooine")).toBeNull();
  expect(screen.getByRole("button", { name: "Next page" }).disabled).toBe(true);

  await user.click(screen.getByRole("button", { name: "People" }));
  await screen.findByRole("heading", { name: "Luke Skywalker" });
  expect(screen.getByText("Birth year - 19BBY")).toBeTruthy();
});

it("says so when the Star Wars API answers with an error", async () => {
  openPage(async () => new Response("down", { status: 503 }));
  await screen.findByText("Error fetching data");
});
