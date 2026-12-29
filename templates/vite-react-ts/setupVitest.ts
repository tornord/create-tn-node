import { afterAll, beforeAll, beforeEach } from "vitest";

declare global {
  var after: typeof afterAll;
  var before: typeof beforeAll;
}

const setup = () => {
  process.env.NODE_ENV = "test";
  process.env.TZ = "Europe/Stockholm";
};

export { setup };

beforeAll(() => {});

beforeEach(() => {});

globalThis.after = afterAll;
globalThis.before = beforeAll;
