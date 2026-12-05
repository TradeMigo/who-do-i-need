import { describe, expect, it } from "vitest";
import { filterJobs, JOBS } from "./jobs";

describe("job content", () => {
  it("has unique, link-safe ids", () => {
    const ids = JOBS.map((j) => j.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("links an official source for every job with a legal or building-regs rule", () => {
    for (const j of JOBS.filter((x) => x.rule !== "none")) expect(j.sources.length, j.id).toBeGreaterThan(0);
  });

  it("only links to https sources", () => {
    for (const j of JOBS) for (const s of j.sources) expect(s.url, j.id).toMatch(/^https:\/\//);
  });

  it("fills in every section of every answer", () => {
    for (const j of JOBS) {
      expect(j.who.trim(), j.id).not.toBe("");
      expect(j.law.length, j.id).toBeGreaterThan(0);
      expect(j.check.length, j.id).toBeGreaterThan(0);
      expect(j.paperwork.length, j.id).toBeGreaterThan(0);
    }
  });
});

describe("filterJobs", () => {
  it("returns everything for an empty search", () => {
    expect(filterJobs("  ")).toHaveLength(JOBS.length);
  });
  it("matches every word, in any order, ignoring case", () => {
    const ids = filterJobs("FUSE box").map((j) => j.id);
    expect(ids).toContain("fuse-box");
    expect(filterJobs("box fuse").map((j) => j.id)).toEqual(ids);
  });
  it("returns nothing for nonsense", () => {
    expect(filterJobs("zzzqqq")).toEqual([]);
  });
});
