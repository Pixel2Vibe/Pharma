import React, { useState } from "react";
import { cn } from "../components/cn.js";
import { Container } from "../components/Container.jsx";
import { Button } from "../components/Button.jsx";
import { Eyebrow } from "../components/Section.jsx";
import { useRouter } from "../lib/router.jsx";
import { STEPS, saveAnswers, loadAnswers } from "../lib/assessment.js";

/* A single selectable row — square indicator + label, hairline separated.
   `shape="box"` for multi-select, `shape="dot"` for single-select. */
function Choice({ selected, onToggle, label, shape = "box" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className={cn(
        "group flex w-full items-center gap-3 border-b border-rule py-3 text-left transition-colors hover:border-ink-900",
        selected && "border-ink-900"
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-3 w-3 shrink-0 items-center justify-center border border-ink-900",
          shape === "dot" ? "rounded-full" : "rounded-none",
          selected ? "bg-ink-900" : "bg-transparent group-hover:border-ink-900"
        )}
      >
        {selected && shape === "box" && (
          <span className="h-1 w-1 bg-paper-50" />
        )}
      </span>
      <span
        className={cn(
          "font-body text-base",
          selected ? "text-ink-900" : "text-ink-700"
        )}
      >
        {label}
      </span>
    </button>
  );
}

export default function Assessment() {
  const { navigate } = useRouter();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(
    () => loadAnswers() || { goals: [], lifestyle: {}, diet: {}, medications: [], conditions: [] }
  );

  const step = STEPS[i];
  const isFirst = i === 0;
  const isLast = i === STEPS.length - 1;

  /* ---- answer updaters ---- */
  function toggleMulti(stepId, value, exclusive) {
    setAnswers((prev) => {
      const current = prev[stepId] || [];
      let next;
      if (value === exclusive) {
        next = current.includes(value) ? [] : [value];
      } else {
        next = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current.filter((v) => v !== exclusive), value];
      }
      return { ...prev, [stepId]: next };
    });
  }

  function setGroup(stepId, groupId, value) {
    setAnswers((prev) => ({
      ...prev,
      [stepId]: { ...(prev[stepId] || {}), [groupId]: value },
    }));
  }

  /* ---- gate: require at least one goal ---- */
  const canContinue = step.id === "goals" ? (answers.goals?.length || 0) > 0 : true;

  function next() {
    if (isLast) {
      saveAnswers(answers);
      navigate("/recommendations");
      return;
    }
    setI((v) => v + 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function back() {
    if (isFirst) {
      navigate("/");
      return;
    }
    setI((v) => v - 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const progress = ((i + 1) / STEPS.length) * 100;

  return (
    <Container className="max-w-[42rem] py-12 md:py-16">
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          <Eyebrow>{step.eyebrow}</Eyebrow>
          <span className="font-body text-xs tabular-nums text-ink-500">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-rule">
          <div className="h-px bg-ink-900 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question */}
      <h1 className="font-display text-3xl leading-tight tracking-tight text-ink-900 md:text-4xl">
        {step.title}
      </h1>
      <p className="mt-4 font-body text-base text-ink-700">{step.help}</p>

      {/* Options */}
      <div className="mt-8">
        {step.type === "multi" && (
          <div className="border-t border-rule">
            {step.options.map((opt) => (
              <Choice
                key={opt.value}
                label={opt.label}
                selected={(answers[step.id] || []).includes(opt.value)}
                onToggle={() => toggleMulti(step.id, opt.value, step.exclusive)}
              />
            ))}
          </div>
        )}

        {step.type === "single-group" && (
          <div className="space-y-8">
            {step.groups.map((g) => (
              <fieldset key={g.id}>
                <legend className="font-body text-xs uppercase tracking-wider text-ink-500">
                  {g.label}
                </legend>
                <div className="mt-1 border-t border-rule">
                  {g.options.map((opt) => (
                    <Choice
                      key={opt.value}
                      shape="dot"
                      label={opt.label}
                      selected={answers[step.id]?.[g.id] === opt.value}
                      onToggle={() => setGroup(step.id, g.id, opt.value)}
                    />
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-rule pt-6">
        <Button variant="quiet" size="lg" onClick={back}>
          {isFirst ? "Cancel" : "Back"}
        </Button>
        <Button
          variant={isLast ? "accent" : "primary"}
          size="lg"
          onClick={next}
          disabled={!canContinue}
        >
          {isLast ? "See my routine" : "Continue"}
        </Button>
      </div>

      {step.id === "medications" || step.id === "conditions" ? (
        <p className="mt-6 font-body text-xs text-ink-500">
          Your answers stay on this device for this session only and are used to
          check for interactions. We don&rsquo;t store them to your account
          unless you ask us to.
        </p>
      ) : null}
    </Container>
  );
}
