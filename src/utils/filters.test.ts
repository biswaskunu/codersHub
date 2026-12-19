import { describe, expect, it } from "vitest";
import type { Roadmap } from "../types";
import { filterRoadmaps } from "./filters";

const roadmaps: Roadmap[] = [
  {
    id: "a",
    title: "Web Development",
    desc: "HTML and CSS.",
    icon: "fa-code",
    steps: [],
  },
  {
    id: "b",
    title: "Go Backend",
    desc: "Concurrent servers.",
    icon: "fa-server",
    steps: [],
  },
];

describe("filterRoadmaps", () => {
  it("returns all roadmaps for an empty query", () => {
    expect(filterRoadmaps(roadmaps, "   ")).toHaveLength(2);
  });

  it("matches title or description", () => {
    expect(
      filterRoadmaps(roadmaps, "css").map((roadmap) => roadmap.id),
    ).toEqual(["a"]);
    expect(filterRoadmaps(roadmaps, "go").map((roadmap) => roadmap.id)).toEqual(
      ["b"],
    );
  });
});
