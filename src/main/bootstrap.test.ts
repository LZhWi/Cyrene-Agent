import { expect, it, vi } from "vitest";
import { app } from "electron";

vi.mock("electron", () => ({
  app: { requestSingleInstanceLock: vi.fn(() => false), quit: vi.fn() },
}));

it("quits a duplicate before loading the desktop runtime", async () => {
  await import("./bootstrap");
  expect(app.requestSingleInstanceLock).toHaveBeenCalledOnce();
  expect(app.quit).toHaveBeenCalledOnce();
});
