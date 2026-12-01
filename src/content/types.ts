export type StageId = 1 | 2 | 3 | 4 | 5;

export type Stage = {
  id: StageId;
  title: string;
  description: string;
  tag: string;
  short: string;
};

export type Project = {
  id: number;
  stage: StageId;
  name: string;
  short: string;
  summary: string;
  stack: string[];
  detail: string;
  learned: string;
  feature?: string;
  image?: string;
  image2?: string;
  repo?: string;
  live?: string;
  liveNote?: string;
};
