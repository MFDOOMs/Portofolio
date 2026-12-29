import recorded from "./chat-demo.json" with { type: "json" };

/** One claim the model drafted, and what the checks made of it. */
export type Check = {
  text: string;
  quote: string;
  kept: boolean;
  reason: string | null;
};

/** A cited paper page, cropped around the quote. */
export type Source = {
  title: string;
  authors: string;
  year: number;
  journal: string;
  doi: string;
  page: number;
  quote: string;
  image: string;
  width: number;
  height: number;
};

export type Chat = {
  question: string;
  english: string;
  type: "answer" | "no_reference" | "diagnosis" | "emergency" | "off_topic";
  text: string;
  /** How long the real run took. */
  seconds: number;
  passages: number;
  papers: number;
  checks?: Check[];
  sources?: Source[];
};

/** Real runs of the chatbot, recorded by scripts/build-chat-demo.py. */
export const chats = recorded as Chat[];

export type Claim = { text: string; warning: boolean; source: number };

/** Splits an answer into its claims; every claim ends in its own [n]. */
export function claimsOf(answer: string): Claim[] {
  return answer
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      const [, text, source] = line.match(/^(?:\* )?(.*?)\[(\d+)\]$/) ?? [];
      if (!text) throw new Error(`Claim without a source: ${line}`);
      return {
        text: text.replace("**Perhatian:** ", ""),
        warning: text.includes("**Perhatian:**"),
        source: Number(source) - 1,
      };
    });
}

/** Checker verdicts read "unsupported: why"; the page only needs the why. */
export const whyCut = (check: Check) =>
  (check.reason ?? "").replace(/^\w+: /, "");
