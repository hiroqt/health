"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { PiArrowRight, PiArrowLeft, PiCheckFat, PiSyringeFill, PiX, PiLightbulbFilament, PiWarningCircleFill } from "react-icons/pi";
import { OrderIntakeForm } from "@/components/forms/OrderIntakeForm";

// ─── Animation ────────────────────────────────────────────────────────────────
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const questionVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? 48 : -48,
    scale: 0.97,
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease },
  },
  exit: (dir: number) => ({
    opacity: 0,
    y: dir > 0 ? -48 : 48,
    scale: 0.97,
    transition: { duration: 0.32, ease },
  }),
};

const optionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease, delay: i * 0.07 },
  }),
};

// ─── Trivia ───────────────────────────────────────────────────────────────────
type Trivia = { eyebrow: string; headline: string; body: string };

const TRIVIA: Record<string, Trivia> = {
  goal: {
    eyebrow: "Did you know",
    headline: "Your goals shape your biology.",
    body: "Research shows that people who articulate a clear health goal are 2–3× more likely to sustain lifestyle changes over 6 months compared to those who start without one.",
  },
  gender: {
    eyebrow: "Quick science",
    headline: "Hormones drive more than you think.",
    body: "Estrogen and testosterone directly influence where the body stores fat, how quickly it burns calories, and how medications like GLP-1 agonists are metabolized — making biological sex a key variable in any treatment plan.",
  },
  age: {
    eyebrow: "Worth knowing",
    headline: "Metabolism shifts every decade.",
    body: "After age 30, resting metabolic rate drops roughly 1–2% per decade. The good news: doctor-guided interventions can recalibrate this — regardless of where you're starting from.",
  },
  weight_history: {
    eyebrow: "You're not alone",
    headline: "Duration matters — but it's not destiny.",
    body: "Studies on GLP-1 therapies show meaningful weight loss even in people who've struggled for over a decade. The length of the struggle often reflects biology, not willpower.",
  },
  conditions: {
    eyebrow: "Good to know",
    headline: "Comorbidities change the equation.",
    body: "Conditions like Type 2 diabetes and hypertension are strongly linked to excess adipose tissue. Treating the root cause — weight — often improves or resolves these conditions without extra medication.",
  },
  previous_treatments: {
    eyebrow: "The data says",
    headline: "Most diets fail long-term without support.",
    body: "Up to 80% of weight lost through diet alone is regained within 5 years. Physician-supervised programs with pharmacological support show significantly better long-term outcomes.",
  },
  name: {
    eyebrow: "Almost there",
    headline: "Personalization starts with a name.",
    body: "Your doctor won't be reading a spreadsheet — they'll be reading your story. Every detail you share, from your name to your history, informs a plan built around you specifically.",
  },
};

const triviaVariants = {
  enter:  { opacity: 0, scale: 0.96, y: 24 },
  center: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.5, ease } },
  exit:   { opacity: 0, scale: 0.96, y: -20, transition: { duration: 0.3, ease } },
};

const wordVariants = {
  hidden:  { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease, delay: 0.1 + i * 0.04 },
  }),
};

function TriviaScreen({ trivia, onContinue }: { trivia: Trivia; onContinue: () => void }) {
  // Split headline into words for staggered reveal
  const words = trivia.headline.split(" ");

  // Auto-advance after 3.2s
  useEffect(() => {
    const t = setTimeout(onContinue, 3200);
    return () => clearTimeout(t);
  }, [onContinue]);

  return (
    <motion.div
      key="trivia"
      variants={triviaVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="flex flex-col gap-6 w-full"
    >
      {/* Card */}
      <div
        className="relative rounded-[22px] overflow-hidden p-7 flex flex-col gap-5"
        style={{
          background: "linear-gradient(140deg, #2E1010 0%, #1A0808 60%, #0F0404 100%)",
          border: "1px solid rgba(240,112,112,0.18)",
          boxShadow: "0 16px 48px rgba(240,112,112,0.12)",
        }}
      >
        {/* Slash decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div style={{ position: "absolute", top: "-20%", left: "8%", width: "5px", height: "140%", background: "rgba(240,112,112,0.14)", transform: "rotate(-16deg)" }} />
          <div style={{ position: "absolute", top: "-20%", left: "12%", width: "5px", height: "140%", background: "rgba(240,112,112,0.07)", transform: "rotate(-16deg)" }} />
        </div>

        {/* Icon + eyebrow */}
        <div className="flex items-center gap-2.5 relative">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "rgba(240,112,112,0.18)" }}
          >
            <PiLightbulbFilament size={16} style={{ color: "#F07070" }} />
          </div>
          <span
            className="text-[10.5px] font-bold tracking-[0.22em] uppercase"
            style={{ color: "rgba(240,112,112,0.7)" }}
          >
            {trivia.eyebrow}
          </span>
        </div>

        {/* Headline — word by word reveal */}
        <motion.h2
          className="font-display leading-[1.15] relative"
          style={{ fontSize: "clamp(1.45rem, 3.5vw, 1.9rem)", color: "white" }}
          initial="hidden"
          animate="visible"
        >
          {words.map((word, i) => (
            <motion.span key={i} custom={i} variants={wordVariants} style={{ display: "inline-block", marginRight: "0.28em" }}>
              {word}
            </motion.span>
          ))}
        </motion.h2>

        {/* Body */}
        <motion.p
          className="text-[14px] leading-relaxed relative"
          style={{ color: "rgba(255,255,255,0.6)" }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.45 } }}
        >
          {trivia.body}
        </motion.p>

        {/* Progress strip */}
        <div className="w-full h-0.5 rounded-full overflow-hidden relative" style={{ background: "rgba(240,112,112,0.15)" }}>
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #F07070, #D94040)", originX: 0 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.2, ease: "linear" }}
          />
        </div>
      </div>

      {/* Skip tap */}
      <button
        type="button"
        onClick={onContinue}
        className="self-center text-[12.5px] font-medium transition-colors duration-150 cursor-pointer"
        style={{ color: "#C4A0A0" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#F07070"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#C4A0A0"; }}
      >
        Skip →
      </button>
    </motion.div>
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────
type Option = { label: string; value: string };
type Question =
  | { id: string; type: "single"; label: string; sublabel?: string; options: Option[] }
  | { id: string; type: "multiple"; label: string; sublabel?: string; options: Option[]; maxChoices?: number }
  | { id: string; type: "input"; label: string; sublabel?: string; placeholder: string; inputType?: string };

// ─── Questions ────────────────────────────────────────────────────────────────
const QUESTIONS: Question[] = [
  {
    id: "goal",
    type: "single",
    label: "What's your primary goal?",
    sublabel: "We'll tailor your program around what matters most to you.",
    options: [
      { label: "Lose weight",          value: "lose_weight"    },
      { label: "Boost energy & focus", value: "energy"         },
      { label: "Improve skin health",  value: "skin"           },
      { label: "All of the above",     value: "all"            },
    ],
  },
  {
    id: "gender",
    type: "single",
    label: "How do you identify?",
    sublabel: "Some treatments are adjusted based on biological factors.",
    options: [
      { label: "Female",           value: "female"            },
      { label: "Male",             value: "male"              },
      { label: "Non-binary",       value: "nonbinary"         },
      { label: "Prefer not to say", value: "no_answer"        },
    ],
  },
  {
    id: "age",
    type: "single",
    label: "What's your age range?",
    sublabel: "Treatment protocols vary depending on your age group.",
    options: [
      { label: "18 – 24", value: "18_24" },
      { label: "25 – 34", value: "25_34" },
      { label: "35 – 44", value: "35_44" },
      { label: "45 – 54", value: "45_54" },
      { label: "55+",     value: "55_plus" },
    ],
  },
  {
    id: "weight_goal",
    type: "single",
    label: "What is your weight goal?",
    sublabel: "This helps your doctor set realistic milestones for your plan.",
    options: [
      { label: "Lose 1 – 5 kg",           value: "lose_1_5"   },
      { label: "Lose 5 – 10 kg",          value: "lose_5_10"  },
      { label: "Lose 10 – 20 kg",         value: "lose_10_20" },
      { label: "Lose 20+ kg",             value: "lose_20_plus" },
      { label: "Maintain my weight",      value: "maintain"   },
    ],
  },
  {
    id: "weight_history",
    type: "single",
    label: "How long have you been trying to reach your goal weight?",
    options: [
      { label: "Less than 6 months",  value: "lt_6mo"  },
      { label: "6 months – 1 year",   value: "6mo_1yr" },
      { label: "1 – 3 years",         value: "1_3yr"   },
      { label: "More than 3 years",   value: "gt_3yr"  },
    ],
  },
  {
    id: "conditions",
    type: "multiple",
    label: "Have you been diagnosed with any of the following?",
    sublabel: "Select all that apply. This helps your doctor ensure safety.",
    options: [
      { label: "Type 2 diabetes",      value: "t2d"        },
      { label: "High blood pressure",  value: "hbp"        },
      { label: "High cholesterol",     value: "cholesterol" },
      { label: "Thyroid disorder",     value: "thyroid"    },
      { label: "Heart disease",        value: "heart"      },
      { label: "None of the above",    value: "none"       },
    ],
  },
  {
    id: "previous_treatments",
    type: "multiple",
    label: "Have you tried any of these before?",
    sublabel: "Select all that apply.",
    options: [
      { label: "Diet & exercise only",  value: "diet_exercise" },
      { label: "Prescription medication", value: "rx"          },
      { label: "Weight loss surgery",   value: "surgery"       },
      { label: "Supplements / OTC",     value: "otc"           },
      { label: "None",                  value: "none"          },
    ],
  },
  {
    id: "name",
    type: "input",
    label: "What is your full name?",
    sublabel: "Your doctor will use this to personalize your plan.",
    placeholder: "Your full name",
  },
  {
    id: "email",
    type: "input",
    label: "Where should we send your results?",
    sublabel: "A licensed doctor will review your answers within 24 hours.",
    placeholder: "your@email.com",
    inputType: "email",
  },
];

type Answers = Record<string, string | string[]>;

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="w-full" aria-label={`Question ${step} of ${total}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "#9A7878" }}>
          {step} / {total}
        </span>
        <span className="text-[11px] font-semibold" style={{ color: "#F07070" }}>{pct}%</span>
      </div>
      <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "#F5DADA" }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #F07070, #E85555)" }}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.45, ease }}
        />
      </div>
    </div>
  );
}

// ─── Single choice ────────────────────────────────────────────────────────────
function SingleChoice({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 w-full">
      {options.map((opt, i) => {
        const selected = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            type="button"
            custom={i}
            variants={optionVariants}
            initial="hidden"
            animate="visible"
            onClick={() => onChange(opt.value)}
            className="w-full flex items-center justify-between rounded-[14px] px-5 py-4 text-left transition-all duration-200 cursor-pointer"
            style={{
              background: selected ? "#FFF0F0" : "white",
              border: `1.5px solid ${selected ? "#F07070" : "#F5DADA"}`,
              boxShadow: selected
                ? "0 0 0 3px rgba(240,112,112,0.12)"
                : "0 1px 3px rgba(240,112,112,0.06)",
            }}
          >
            <span
              className="text-[15px] font-medium"
              style={{ color: selected ? "#D94040" : "#1A0A0A" }}
            >
              {opt.label}
            </span>
            <span
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200"
              style={{
                borderColor: selected ? "#F07070" : "#E8BFBF",
                background: selected ? "#F07070" : "transparent",
              }}
            >
              {selected && <PiCheckFat size={10} color="white" />}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

// ─── Multi choice ─────────────────────────────────────────────────────────────
function MultiChoice({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const toggle = (val: string) => {
    if (val === "none") {
      onChange(["none"]);
      return;
    }
    const without = value.filter((v) => v !== "none");
    onChange(
      without.includes(val) ? without.filter((v) => v !== val) : [...without, val]
    );
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {options.map((opt, i) => {
        const selected = value.includes(opt.value);
        return (
          <motion.button
            key={opt.value}
            type="button"
            custom={i}
            variants={optionVariants}
            initial="hidden"
            animate="visible"
            onClick={() => toggle(opt.value)}
            className="w-full flex items-center justify-between rounded-[14px] px-5 py-4 text-left transition-all duration-200 cursor-pointer"
            style={{
              background: selected ? "#FFF0F0" : "white",
              border: `1.5px solid ${selected ? "#F07070" : "#F5DADA"}`,
              boxShadow: selected
                ? "0 0 0 3px rgba(240,112,112,0.12)"
                : "0 1px 3px rgba(240,112,112,0.06)",
            }}
          >
            <span
              className="text-[15px] font-medium"
              style={{ color: selected ? "#D94040" : "#1A0A0A" }}
            >
              {opt.label}
            </span>
            <span
              className="w-5 h-5 rounded-[5px] border-2 flex items-center justify-center shrink-0 transition-all duration-200"
              style={{
                borderColor: selected ? "#F07070" : "#E8BFBF",
                background: selected ? "#F07070" : "transparent",
              }}
            >
              {selected && <PiCheckFat size={10} color="white" />}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

// ─── Text input ───────────────────────────────────────────────────────────────
function TextInput({
  placeholder,
  value,
  onChange,
  inputType = "text",
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  inputType?: string;
}) {
  return (
    <motion.div
      custom={0}
      variants={optionVariants}
      initial="hidden"
      animate="visible"
      className="w-full"
    >
      <input
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
        className="w-full rounded-[14px] px-5 py-4 text-[16px] font-medium outline-none transition-all duration-200"
        style={{
          background: "white",
          border: "1.5px solid #F5DADA",
          color: "#1A0A0A",
          boxShadow: "0 1px 3px rgba(240,112,112,0.06)",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "#F07070";
          e.currentTarget.style.boxShadow = "0 0 0 3px rgba(240,112,112,0.12)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "#F5DADA";
          e.currentTarget.style.boxShadow = "0 1px 3px rgba(240,112,112,0.06)";
        }}
      />
    </motion.div>
  );
}

export default function QuizClient() {
  const [step, setStep]               = useState(0); // 0-indexed
  const [dir, setDir]                 = useState(1); // 1 = forward, -1 = back
  const [answers, setAnswers]         = useState<Answers>({});
  const [done, setDone]               = useState(false);
  const [triviaId, setTriviaId]       = useState<string | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [requiredNotice, setRequiredNotice]   = useState(false);

  // Session tracking & Google Sheets sync
  const [sessionId, setSessionId] = useState<string>("");
  const [startedAt, setStartedAt] = useState<string>("");
  const lastSyncedRef = React.useRef<string>("");

  // Check if redirected from /order without taking the quiz
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("required") === "true") {
        setRequiredNotice(true);
      }
    }
  }, []);

  // Initialize or restore unique quiz session ID
  useEffect(() => {
    try {
      let currentId = sessionStorage.getItem("tearsize_quiz_session_id");
      let currentStartedAt = sessionStorage.getItem("tearsize_quiz_started_at");
      if (!currentId) {
        currentId = `QZ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        currentStartedAt = new Date().toISOString();
        sessionStorage.setItem("tearsize_quiz_session_id", currentId);
        sessionStorage.setItem("tearsize_quiz_started_at", currentStartedAt);
      }
      setSessionId(currentId);
      setStartedAt(currentStartedAt || new Date().toISOString());
    } catch {
      const fallbackId = `QZ-${Date.now().toString(36).toUpperCase()}`;
      setSessionId(fallbackId);
      setStartedAt(new Date().toISOString());
    }
  }, []);

  const total = QUESTIONS.length;

  const syncQuizProgress = React.useCallback(
    (
      status: "In Progress" | "Completed" | "Abandoned",
      targetStep: number,
      latestAnswers: Answers
    ) => {
      const activeSessionId =
        sessionId ||
        (typeof window !== "undefined" ? sessionStorage.getItem("tearsize_quiz_session_id") : null);
      if (!activeSessionId) return;

      const activeStartedAt =
        startedAt ||
        (typeof window !== "undefined" ? sessionStorage.getItem("tearsize_quiz_started_at") : null) ||
        new Date().toISOString();

      const answersKey = `${status}:${targetStep}:${JSON.stringify(latestAnswers)}`;
      if (lastSyncedRef.current === answersKey) return;
      lastSyncedRef.current = answersKey;

      try {
        const payload = {
          sessionId: activeSessionId,
          status,
          step: Math.min(targetStep + 1, QUESTIONS.length),
          totalSteps: QUESTIONS.length,
          startedAt: activeStartedAt,
          answers: latestAnswers,
        };

        fetch("/api/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch((err) => {
          console.warn("[QuizClient] Background sync notice:", err);
        });
      } catch (err) {
        console.warn("[QuizClient] Sync notice:", err);
      }
    },
    [sessionId, startedAt]
  );

  // Persist quiz completion to sessionStorage so /order is unlocked & sync completed status
  useEffect(() => {
    if (done) {
      try {
        sessionStorage.setItem("tearsize_quiz_completed", "true");
        sessionStorage.setItem(
          "tearsize_quiz_data",
          JSON.stringify({
            answers,
            completedAt: new Date().toISOString(),
          })
        );
      } catch (err) {
        console.warn("Could not save quiz session:", err);
      }
      syncQuizProgress("Completed", total - 1, answers);
    }
  }, [done, answers, syncQuizProgress, total]);

  // Warn before browser tab close / refresh & save attempt
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!done && Object.keys(answers).length > 0) {
        const activeSessionId =
          sessionId || sessionStorage.getItem("tearsize_quiz_session_id");
        if (activeSessionId) {
          const payload = JSON.stringify({
            sessionId: activeSessionId,
            status: "In Progress",
            step: step + 1,
            totalSteps: total,
            startedAt: startedAt || sessionStorage.getItem("tearsize_quiz_started_at"),
            answers,
          });
          if (typeof navigator !== "undefined" && navigator.sendBeacon) {
            navigator.sendBeacon("/api/quiz", new Blob([payload], { type: "application/json" }));
          }
        }
      }
      e.preventDefault();
      e.returnValue = "";
      return "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [done, answers, step, sessionId, startedAt, total]);

  // Intercept browser back button in web tab and show confirmation dialog
  useEffect(() => {
    window.history.pushState({ page: "quiz" }, "", window.location.href);

    const handlePopState = (e: PopStateEvent) => {
      e.preventDefault();
      window.history.pushState({ page: "quiz" }, "", window.location.href);
      setShowExitConfirm(true);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const question = QUESTIONS[step];

  // Current answer
  const currentAnswer = answers[question?.id] ?? (question?.type === "multiple" ? [] : "");

  const canAdvance = (() => {
    if (!question) return false;
    const a = answers[question.id];
    if (question.type === "single")   return typeof a === "string" && a.length > 0;
    if (question.type === "multiple") return Array.isArray(a) && a.length > 0;
    if (question.type === "input")    return typeof a === "string" && a.trim().length > 0;
    return false;
  })();

  const setAnswer = (id: string, val: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  // After trivia is dismissed, advance to the next step
  const afterTrivia = () => {
    setTriviaId(null);
    setDir(1);
    setStep((s) => s + 1);
  };

  const goNext = () => {
    if (!canAdvance || !question) return;
    const isLast = step === total - 1;
    if (isLast) {
      setDone(true);
      syncQuizProgress("Completed", step, answers);
      return;
    }
    syncQuizProgress("In Progress", step, answers);
    // Show trivia if one exists for this question
    if (TRIVIA[question.id]) {
      setTriviaId(question.id);
    } else {
      setDir(1);
      setStep((s) => s + 1);
    }
  };

  const goBack = () => {
    if (triviaId) { setTriviaId(null); return; } // dismiss trivia first
    if (step === 0) return;
    setDir(-1);
    setStep((s) => s - 1);
  };

  // Auto-advance on single choice selection
  const handleSingleChange = (id: string, val: string) => {
    const nextAnswers = { ...answers, [id]: val };
    setAnswer(id, val);
    syncQuizProgress("In Progress", step, nextAnswers);
    setTimeout(() => {
      const isLast = step === total - 1;
      if (isLast) {
        setDone(true);
        syncQuizProgress("Completed", step, nextAnswers);
        return;
      }
      if (TRIVIA[id]) {
        setTriviaId(id);
      } else {
        setDir(1);
        setStep((s) => s + 1);
      }
    }, 340);
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #FFF5F5 0%, #FFFFFF 50%)" }}
    >
      {/* ── Exit confirmation dialog ── */}
      <AnimatePresence>
        {showExitConfirm && (
          <motion.div
            key="exit-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowExitConfirm(false)}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              key="exit-dialog-card"
              initial={{ scale: 0.92, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 14 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[380px] bg-white rounded-[28px] p-6 sm:p-7 flex flex-col gap-5 relative shadow-2xl border border-[#F5DADA] cursor-default"
            >
              {/* Top-Right Close Button (X) */}
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFF0F0] text-[#9A7878] hover:text-[#D94040] hover:bg-[#FADADD] transition-colors flex items-center justify-center cursor-pointer"
                title="Close"
              >
                <PiX size={16} />
              </button>

              {/* Warning Icon Badge */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-xs"
                style={{ background: "#FFF0F0" }}
              >
                <PiWarningCircleFill size={26} style={{ color: "#F07070" }} />
              </div>

              <div className="flex flex-col gap-1.5">
                <h2
                  className="font-display font-bold text-[#1A0A0A] leading-snug"
                  style={{ fontSize: "1.25rem" }}
                >
                  {done ? "Leave order checkout?" : "Leave the assessment?"}
                </h2>
                <p className="text-[13.5px] leading-relaxed text-[#9A7878]">
                  {done
                    ? "Your medication selection and order intake details won't be saved if you navigate away."
                    : "Your assessment progress won't be saved. You'll need to start over if you come back."}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <Link
                  href="/"
                  onClick={() => {
                    if (!done && Object.keys(answers).length > 0) {
                      syncQuizProgress("Abandoned", step, answers);
                    }
                  }}
                  className="flex items-center justify-center rounded-full font-bold text-white transition-colors duration-200 shadow-sm"
                  style={{ background: "#F07070", fontSize: "14px", minHeight: "46px" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#D94040"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F07070"; }}
                >
                  {done ? "Yes, leave checkout" : "Yes, leave assessment"}
                </Link>
                <button
                  type="button"
                  onClick={() => setShowExitConfirm(false)}
                  className="flex items-center justify-center rounded-full font-semibold transition-colors duration-200 cursor-pointer text-[#4A3333] border border-[#F5DADA] hover:border-[#E8BFBF] bg-white text-[14px]"
                  style={{ minHeight: "46px" }}
                >
                  {done ? "Stay on checkout" : "Keep going"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Brand slash decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div style={{ position: "absolute", top: "-10%", left: "4%", width: "6px", height: "130%", background: "rgba(240,112,112,0.08)", transform: "rotate(-16deg)" }} />
        <div style={{ position: "absolute", top: "-10%", left: "7.5%", width: "6px", height: "130%", background: "rgba(240,112,112,0.05)", transform: "rotate(-16deg)" }} />
        <div style={{ position: "absolute", top: "5%", right: "4%", width: "90px", height: "90px", background: "rgba(240,112,112,0.05)", transform: "rotate(45deg)", borderRadius: "12px" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "10%", width: "55px", height: "55px", background: "rgba(240,112,112,0.04)", transform: "rotate(45deg)", borderRadius: "8px" }} />
      </div>

      {/* Header */}
      <header className={`relative z-10 w-full px-5 py-5 flex items-center justify-between ${done ? "max-w-6xl" : "max-w-[600px]"} mx-auto transition-all duration-300`}>
        <button
          type="button"
          onClick={() => setShowExitConfirm(true)}
          aria-label="by tearsize home"
          className="flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 text-left"
        >
          <span className="font-display font-medium leading-none select-none" style={{ color: "#9A7878", fontSize: "0.9rem" }}>by</span>
          <span className="font-display font-black italic leading-none select-none" style={{ color: "#F07070", fontSize: "1.4rem" }}>
            tears
          </span>
          <PiSyringeFill size={24} style={{ color: "#F07070", transform: "rotate(-25deg)", margin: "0 -2px" }} aria-hidden="true" />
          <span className="font-display font-black italic leading-none select-none" style={{ color: "#F07070", fontSize: "1.4rem" }}>
            ze
          </span>
        </button>
        <button
          type="button"
          onClick={() => setShowExitConfirm(true)}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer bg-[#F5DADA] hover:bg-[#FADADD] text-[#9A7878] hover:text-[#D94040]"
          aria-label={done ? "Exit checkout" : "Exit assessment"}
        >
          <PiX size={16} />
        </button>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-8">
        <div className={`w-full ${done ? "max-w-6xl" : "max-w-[520px]"} mx-auto flex flex-col gap-8 transition-all duration-500`}>

          {!done && question && (
            <>
              {/* Medical Assessment Required Banner (if redirected from /order) */}
              {requiredNotice && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF0F0] border border-[#F5DADA] text-[#D94040] text-[13px] leading-snug shadow-xs"
                >
                  <PiWarningCircleFill size={20} className="shrink-0 mt-0.5 text-[#FF5A5F]" />
                  <div className="flex-1">
                    <strong className="font-semibold block text-[#0F0F0F] mb-0.5">Medical Intake Required</strong>
                    <span>To ensure patient safety and proper dosage, a licensed doctor must review your health goals before orders can be placed. Please complete this quick 1-minute assessment.</span>
                  </div>
                </motion.div>
              )}

              {/* Progress */}
              <ProgressBar step={step + 1} total={total} />

              {/* Question card / Trivia */}
              <div className="relative" style={{ minHeight: "420px" }}>
                <AnimatePresence mode="wait" custom={dir}>

                  {/* ── Trivia interstitial ── */}
                  {triviaId && TRIVIA[triviaId] && (
                    <TriviaScreen
                      key={`trivia-${triviaId}`}
                      trivia={TRIVIA[triviaId]}
                      onContinue={afterTrivia}
                    />
                  )}

                  {/* ── Question ── */}
                  {!triviaId && (
                  <motion.div
                    key={step}
                    custom={dir}
                    variants={questionVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="flex flex-col gap-6 w-full"
                  >
                    {/* Question text */}
                    <div className="flex flex-col gap-1.5">
                      <h1
                        className="font-display text-[#1A0A0A] leading-[1.15]"
                        style={{ fontSize: "clamp(1.4rem, 3.5vw, 1.85rem)" }}
                      >
                        {question.label}
                      </h1>
                      {question.sublabel && (
                        <p className="text-[14px] leading-relaxed" style={{ color: "#9A7878" }}>
                          {question.sublabel}
                        </p>
                      )}
                    </div>

                    {/* Choices / input */}
                    {question.type === "single" && (
                      <SingleChoice
                        options={question.options}
                        value={currentAnswer as string}
                        onChange={(val) => handleSingleChange(question.id, val)}
                      />
                    )}
                    {question.type === "multiple" && (
                      <MultiChoice
                        options={question.options}
                        value={currentAnswer as string[]}
                        onChange={(val) => setAnswer(question.id, val)}
                      />
                    )}
                    {question.type === "input" && (
                      <TextInput
                        placeholder={question.placeholder}
                        value={currentAnswer as string}
                        onChange={(val) => setAnswer(question.id, val)}
                        inputType={question.inputType}
                      />
                    )}

                    {/* Navigation — only shown for multi / input since single auto-advances */}
                    {(question.type === "multiple" || question.type === "input") && (
                      <div className="flex items-center justify-between gap-3 mt-2">
                        <button
                          type="button"
                          onClick={goBack}
                          disabled={step === 0}
                          className="inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                          style={{
                            color: "#9A7878",
                            fontSize: "13.5px",
                            minHeight: "44px",
                            padding: "0 18px",
                            border: "1.5px solid #F5DADA",
                          }}
                          onMouseEnter={(e) => { if (step > 0) (e.currentTarget as HTMLElement).style.borderColor = "#E8BFBF"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#F5DADA"; }}
                        >
                          <PiArrowLeft size={15} />
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          disabled={!canAdvance}
                          className="inline-flex items-center gap-2 rounded-full font-semibold text-white transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          style={{
                            background: "#F07070",
                            fontSize: "13.5px",
                            minHeight: "44px",
                            padding: "0 28px",
                          }}
                          onMouseEnter={(e) => { if (canAdvance) (e.currentTarget as HTMLElement).style.background = "#D94040"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#F07070"; }}
                        >
                          {step === total - 1 ? "Submit" : "Continue"}
                          <PiArrowRight size={15} />
                        </button>
                      </div>
                    )}

                    {/* Back button for single choice (no forward btn since it auto-advances) */}
                    {question.type === "single" && step > 0 && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="self-start inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer"
                        style={{
                          color: "#9A7878",
                          fontSize: "13px",
                          minHeight: "40px",
                          padding: "0 16px",
                          border: "1.5px solid #F5DADA",
                        }}
                      >
                        <PiArrowLeft size={14} />
                        Back
                      </button>
                    )}
                  </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          {!done && (
            <div className="pt-2 flex flex-col items-center justify-center gap-2">
              <Link
                href="/order?reorder=true"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-[#6E6E6E] hover:text-[#0F0F0F] bg-white border border-[#F5DADA] hover:border-[#FF5A5F]/40 transition-all shadow-xs hover:shadow-sm"
              >
                <span>Already a patient?</span>
                <span className="text-[#FF5A5F] font-bold flex items-center gap-1">
                  Re-order here <PiArrowRight size={14} />
                </span>
              </Link>
            </div>
          )}

          {/* Order Intake Form directly following quiz */}
          <AnimatePresence>
            {done && (
              <OrderIntakeForm
                initialName={(answers["name"] as string) || ""}
                initialEmail={(answers["email"] as string) || ""}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer note */}
      {!done && (
        <footer className="relative z-10 pb-6 text-center px-4">
          <p className="text-[11.5px]" style={{ color: "#C4A0A0" }}>
            Your information is private and never sold. Reviewed by licensed doctors only.
          </p>
        </footer>
      )}
    </div>
  );
}
