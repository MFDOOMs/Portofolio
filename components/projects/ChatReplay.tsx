"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { chats, claimsOf, whyCut, type Chat } from "@/lib/chat";
import { cn } from "@/lib/cn";
import { newTab } from "@/lib/links";

/** What the replay says at each step, and how long it holds it. */
const STEP_MS = 700;

function steps(chat: Chat): string[] {
  if (chat.type === "emergency")
    return ["Matched an emergency phrase. No AI was called."];
  if (chat.type === "diagnosis")
    return ["Asks for personal medical advice. Stopped before the search."];
  const read = `Read ${chat.passages} passages from ${chat.papers} ${chat.papers === 1 ? "paper" : "papers"}.`;
  if (chat.type === "no_reference")
    return [read, "None of them covers this, so it says so."];
  const checks = chat.checks ?? [];
  const cut = checks.filter((check) => !check.kept).length;
  return [
    read,
    `Drafted ${checks.length} claims, each with a quote.`,
    cut
      ? `Checked them against the page and cut ${cut}.`
      : "Checked them against the page. All of them passed.",
  ];
}

/**
 * Real runs of the chatbot, replayed: pick a question, see what the checks cut,
 * and open the paper page behind any claim. The first answer ships with the
 * page, so nothing here depends on the replay running.
 */
export function ChatReplay() {
  const [picked, setPicked] = useState(0);
  const [claim, setClaim] = useState(0);
  const [step, setStep] = useState(Infinity);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  const chat = chats[picked];
  const said = steps(chat);
  const done = step >= said.length;
  const claims = chat.type === "answer" ? claimsOf(chat.text) : [];
  const source = done ? chat.sources?.[claim] : undefined;
  const cut = (chat.checks ?? []).filter((check) => !check.kept);

  function ask(index: number) {
    clearInterval(timer.current);
    setPicked(index);
    setClaim(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(Infinity);
      return;
    }
    setStep(1);
    timer.current = setInterval(() => {
      setStep((now) => {
        if (now >= steps(chats[index]).length) clearInterval(timer.current);
        return now + 1;
      });
    }, STEP_MS);
  }

  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:min-h-[48rem] lg:grid-cols-[17rem_1fr] lg:grid-rows-[auto_1fr] xl:grid-cols-[17rem_1fr_26rem]">
      <div className="lg:row-span-3">
        <h4 className="font-display text-2xl">Ask it something</h4>
        <ul className="border-ink mt-4 border-t-2">
          {chats.map((each, i) => (
            <li key={each.question} className="border-ink border-b-2">
              <button
                type="button"
                aria-pressed={i === picked}
                onClick={() => ask(i)}
                className="aria-pressed:bg-ink aria-pressed:text-paper hover:bg-plate w-full px-3 py-3 text-left transition"
              >
                <span lang="id" className="block font-semibold">
                  {each.question}
                </span>
                <span className="block text-sm">{each.english}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          Recorded from the real system, not live. Health education only, and no
          clinician has reviewed these answers.
        </p>
      </div>

      <div className="min-w-0">
        <div role="status">
          <ol className="marker:text-fire grid list-[square] gap-1 pl-5">
            {said.slice(0, step).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>

        {done && chat.type !== "answer" ? (
          <p
            lang="id"
            className={cn(
              "mt-6 max-w-[46ch] border-l-8 pl-5 text-xl",
              chat.type === "emergency"
                ? "border-fire text-2xl font-semibold"
                : "border-ink",
            )}
          >
            {chat.text}
          </p>
        ) : null}

        {done && claims.length ? (
          <ul className="border-ink mt-6 border-t-2">
            {claims.map((each, i) => (
              <li key={each.source} className="border-ink border-b-2">
                <button
                  type="button"
                  aria-pressed={i === claim}
                  onClick={() => setClaim(i)}
                  className="group hover:bg-plate grid w-full grid-cols-[2.5rem_1fr] items-baseline gap-2 py-4 pr-3 text-left transition"
                >
                  <span className="font-display group-aria-pressed:bg-fire-deep group-aria-pressed:text-paper border-ink group-aria-pressed:border-fire-deep grid size-9 place-items-center border-2 text-lg">
                    {each.source + 1}
                  </span>
                  <span lang="id" className={i === 0 ? "text-xl" : "text-lg"}>
                    {each.warning ? <strong>Perhatian: </strong> : null}
                    {each.text}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="min-w-0 lg:col-start-2 xl:col-start-3 xl:row-span-2">
        {source ? (
          <figure>
            <Image
              key={source.image}
              src={source.image}
              width={source.width}
              height={source.height}
              sizes="(min-width: 1280px) 26rem, 100vw"
              alt={`Page ${source.page} of the paper, with the quote highlighted: “${source.quote}”`}
              className="border-ink w-full border-2 bg-white"
            />
            <figcaption className="mt-3 text-sm">
              Page {source.page} of{" "}
              <a
                href={`https://doi.org/${source.doi}`}
                className="hover:decoration-fire underline decoration-2 underline-offset-4"
                {...newTab}
              >
                {source.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              . {source.authors.split(",")[0]} et al., {source.journal},{" "}
              {source.year}. CC BY.
            </figcaption>
          </figure>
        ) : done ? (
          <p className="border-ink border-2 border-dashed p-8 text-lg">
            No source page. Without one, it doesn’t answer.
          </p>
        ) : null}
      </div>
      {done && cut.length ? (
        <div className="min-w-0 lg:col-start-2">
          <h4 className="font-display text-2xl">Cut before you’d see it</h4>
          <ul className="mt-3 grid gap-4">
            {cut.map((check, i) => (
              <li key={i} className="border-fire border-l-8 pl-4">
                <s lang="id" className="decoration-fire decoration-2">
                  {check.text}
                </s>
                <p className="mt-1 text-sm">{whyCut(check)}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
