import listings from "./jobs.json";

type JobBlock =
  | { type: "heading"; text: string; level: 2 | 3 }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

type Job = {
  slug: string;
  listingTitle: string;
  title: string;
  facts: Record<string, string>;
  blocks: JobBlock[];
  applyUrl: string;
  active?: boolean;
};

export const jobs = (listings as Job[]).filter((job) => job.active !== false);
