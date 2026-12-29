"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { scores, statements, styles, verdict, type Answers } from "@/lib/vak";

const scale = [
  "Strongly disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly agree",
];

const blank: Answers = statements.map(() => null);

/** A six-statement cut of the questionnaire, scored live as it is answered. */
export function LearningStyleQuiz() {
  const [answers, setAnswers] = useState(blank);
  const current = scores(answers);
  const result = verdict(answers);
  const left = answers.filter((answer) => answer === null).length;

  return (
    <div className="border-ink bg-plate shadow-hard border-2">
      <div className="bg-ink text-paper p-panel">
        <dl className="grid gap-3">
          {styles.map((style) => (
            <div
              key={style}
              className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3"
            >
              <dt className="font-semibold">{style}</dt>
              <dd className="contents">
                <span className="border-paper block h-6 border-2">
                  <span
                    className="bg-fire block h-full transition-[width] duration-300"
                    style={{ width: `${current[style] * 20}%` }}
                  />
                </span>
                <span className="text-right tabular-nums">
                  {current[style] ? current[style].toFixed(1) : "–"}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p role="status" className="font-display mt-5 text-2xl">
          {result ?? `${left} to answer`}
        </p>
      </div>

      <div className="p-panel">
        <p className="text-sm">1 is strongly disagree, 5 is strongly agree.</p>
        {statements.map((statement, i) => (
          <fieldset key={statement.text} className="mt-5">
            <legend>{statement.text}</legend>
            <div className="mt-2 flex">
              {scale.map((label, value) => (
                <label
                  key={label}
                  className="border-ink has-checked:bg-fire-deep has-checked:text-paper hover:bg-paper has-focus-visible:outline-fire -mr-0.5 grid h-11 flex-1 cursor-pointer place-items-center border-2 font-semibold transition has-focus-visible:z-10 has-focus-visible:outline-3"
                >
                  <input
                    type="radio"
                    name={`vak-${i}`}
                    className="sr-only"
                    checked={answers[i] === value + 1}
                    onChange={() => setAnswers(answers.with(i, value + 1))}
                  />
                  <span aria-hidden="true">{value + 1}</span>
                  <span className="sr-only">{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => setAnswers(blank)}>
            Start over
          </Button>
          <p className="max-w-[44ch] flex-1 text-sm">
            Demo: six of the fifteen statements, and the highest average wins.
            The real app runs a Random Forest.
          </p>
        </div>
      </div>
    </div>
  );
}
