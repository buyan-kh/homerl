import { AUSTIN_EXAM2 } from "@/data/austin-exam2";
import { CS166_TEST2 } from "@/data/cs166-test2";
import { REVIEW_VARIANT_A } from "@/data/review-variant-a";
import { REVIEW_VARIANT_B } from "@/data/review-variant-b";
import { REVIEW_VARIANT_C } from "@/data/review-variant-c";
import { STAMP_BOOK_CH69 } from "@/data/stamp-book-ch69";
import { STAMP_BOOK_CH1012 } from "@/data/stamp-book-ch1012";
import { CS166_FINAL_REVIEW } from "@/data/cs166-final-review";
import { CS166_FINAL_SPR11 } from "@/data/cs166-final-spr11";
import { CS166_MIDTERM_1 } from "@/data/cs166-midterm-1";
import { CS166_MIDTERM_2 } from "@/data/cs166-midterm-2";
import { CS166_GRAND_FINAL } from "@/data/cs166-grand-final";
import { FINAL_VARIANT_A } from "@/data/final-variant-a";
import { FINAL_VARIANT_B } from "@/data/final-variant-b";
import { HW_ASSIGNMENT_6 } from "@/data/hw-assignment-6";
import { HW_ASSIGNMENT_7 } from "@/data/hw-assignment-7";
import { HW_ASSIGNMENT_8 } from "@/data/hw-assignment-8";
import { HW_ASSIGNMENT_9 } from "@/data/hw-assignment-9";
import { HW_ASSIGNMENT_10 } from "@/data/hw-assignment-10";
import { HW_ASSIGNMENT_11 } from "@/data/hw-assignment-11";
import { HW_ASSIGNMENT_12 } from "@/data/hw-assignment-12";
import { STAMP_OLDER_REVIEW } from "@/data/stamp-older-review";
import { LLM_P1_FOUNDATIONS } from "@/data/llm-p1-foundations";
import { LLM_P2_KERNELS } from "@/data/llm-p2-kernels";
import { LLM_P3_ARCHITECTURE } from "@/data/llm-p3-architecture";
import { LLM_P4_PRETRAINING } from "@/data/llm-p4-pretraining";
import { LLM_P5_POST_TRAINING } from "@/data/llm-p5-post-training";
import { LLM_RL } from "@/data/llm-rl";
import { LLM_P6_EVALS } from "@/data/llm-p6-evals";
import { LLM_P7_INTERPRETABILITY } from "@/data/llm-p7-interpretability";
import { LLM_P8_CAPSTONE } from "@/data/llm-p8-capstone";
import { LLM_MULTIPLE_CHOICE } from "@/data/llm-multiple-choice";
import { LEETCODE_LEVELS } from "@/data/leetcode/meta";
import { CS156_BAYES_NETS_HMM } from "@/data/cs156-bayes-nets-hmm";
import { CS156_CLASS_22_POLL } from "@/data/cs156-class-22-poll";
import type { Question } from "./types";

export type DeckKind = "drill" | "book" | "code";

export type DeckDefinition = {
  slug: string;
  courseSlug: string;
  section: string;
  title: string;
  description: string;
  /** Drills can reshuffle after a finished pass. Books stay in source order. Code sections are coding levels with their own page (no flash cards). */
  kind: DeckKind;
  /** "plain" turns off the CS 166 protocol-notation math rendering (KV, RL, E(...) and so on). Defaults to "protocol". */
  notation?: "protocol" | "plain";
  /** Optional reference books shown on the section page and its course tile. */
  books?: string[];
  questions: Question[];
};

export type CourseExam = {
  href: string;
  label: string;
};

export type CourseDefinition = {
  slug: string;
  title: string;
  description: string;
  sections: DeckDefinition[];
  exams?: CourseExam[];
};

const CS166_SECTIONS: DeckDefinition[] = [
  {
    slug: "cs166/final",
    courseSlug: "cs166",
    section: "final",
    title: "Final Review",
    kind: "drill",
    description: "Stamp's final review with his official solutions: SSL, IKE, Kerberos, GSM, malware detection, heap and stack overflows, serial number patching, and linearization. Code shown in the cards.",
    questions: CS166_FINAL_REVIEW,
  },
  {
    slug: "cs166/midterm-1",
    courseSlug: "cs166",
    section: "midterm-1",
    title: "Midterm 1",
    kind: "drill",
    description: "This semester's CS166 Test 1 (crypto): integrity, stream and block ciphers, ECB and CBC, MAC, Feistel, RSA, knapsack, signatures, certificates, the birthday problem, and the class cryptocurrency. Multiple choice keeps the exam's A-D order. Notation: {X}Alice is Alice's public key, [Y]Alice is her private key, E(P, K) encrypts with a symmetric key, h is a secure hash.",
    questions: CS166_MIDTERM_1,
  },
  {
    slug: "cs166/midterm-2",
    courseSlug: "cs166",
    section: "midterm-2",
    title: "Midterm 2",
    kind: "drill",
    description: "This semester's authentication exam (the file is also headed CS166 Test 1; the topics are Test 2): passwords, salt, biometrics, authorization, firewalls, network protocols, and Fiat-Shamir. Multiple choice keeps the exam's A-D order. Protocol diagrams are on the cards.",
    questions: CS166_MIDTERM_2,
  },
  {
    slug: "cs166/final-spr11",
    courseSlug: "cs166",
    section: "final-spr11",
    title: "Final Spring 2011",
    kind: "drill",
    description: "CS166-01 Final, Spring 2011, every sub-part: SSL, the man-in-the-middle, IKE symmetric main mode, Kerberos, GSM, the canary, malware detection, the heap overflow, the stack overflow past a serial check, the serial-number patch, and the 10-character linearization. Diagrams and code are on the cards.",
    questions: CS166_FINAL_SPR11,
  },
  {
    slug: "cs166/final-variant-a",
    courseSlug: "cs166",
    section: "final-variant-a",
    title: "Final variant A",
    kind: "drill",
    description: "Same shape as the final review with different protocols and code from Stamp's Ch 10-12 slides: SSH, IKE identities and cookies, Kerberos login, GSM replay, stack frames, and linearization math.",
    questions: FINAL_VARIANT_A,
  },
  {
    slug: "cs166/final-variant-b",
    courseSlug: "cs166",
    section: "final-variant-b",
    title: "Final variant B",
    kind: "drill",
    description: "Second altered final: SSL connections, IPsec modes and AH vs ESP, plausible deniability, WEP, GSM keys, race conditions, opaque predicates, and the security testing math.",
    questions: FINAL_VARIANT_B,
  },
  {
    slug: "cs166/book-10-12",
    courseSlug: "cs166",
    section: "book-10-12",
    title: "Stamp Chapters 10 to 12",
    kind: "book",
    description: "The same Ch 10-12 slide cards that are in the Book section: real-world protocols (SSH, SSL, IPsec, Kerberos, WEP, GSM), software flaws and malware, and insecurity in software. Filter by chapter.",
    questions: STAMP_BOOK_CH1012,
  },
  {
    slug: "cs166/review",
    courseSlug: "cs166",
    section: "review",
    title: "Stamp Test 2 review",
    kind: "drill",
    description: "Current Stamp review. People are saying the exam tracks this closely. Drill this first.",
    questions: CS166_TEST2,
  },
  {
    slug: "cs166/variant-a",
    courseSlug: "cs166",
    section: "variant-a",
    title: "Exam-style variant A",
    kind: "drill",
    description: "Same shape as the official review, with different numbers and protocols from the book. Use this to check you did not just memorize the review wording.",
    questions: REVIEW_VARIANT_A,
  },
  {
    slug: "cs166/variant-b",
    courseSlug: "cs166",
    section: "variant-b",
    title: "Exam-style variant B",
    kind: "drill",
    description: "Second altered version of the review: password Cases I-IV, nonce public-key protocols, and a new Fiat-Shamir instance.",
    questions: REVIEW_VARIANT_B,
  },
  {
    slug: "cs166/variant-c",
    courseSlug: "cs166",
    section: "variant-c",
    title: "Exam-style variant C",
    kind: "drill",
    description: "Third altered version, including a different split-password scheme, the timestamp re-sign attack, and signed Diffie-Hellman.",
    questions: REVIEW_VARIANT_C,
  },
  {
    slug: "cs166/austin",
    courseSlug: "cs166",
    section: "austin",
    title: "Austin practice Exam 2",
    kind: "drill",
    description: "Extra practice from Austin's fall17 Exam 2. Different angles: Kerberos, IDS, WEP, iris codes, and more.",
    questions: AUSTIN_EXAM2,
  },
  {
    slug: "cs166/older",
    courseSlug: "cs166",
    section: "older",
    title: "Stamp older review",
    kind: "drill",
    description: "Extra practice from Stamp's older public Test 2 review. Overlapping topics with new numbers and protocol variants.",
    questions: STAMP_OLDER_REVIEW,
  },
  {
    slug: "cs166/book",
    courseSlug: "cs166",
    section: "book",
    title: "Stamp book, Chapters 6-12",
    kind: "book",
    description: "Study cards from Stamp's 3rd edition, Chapters 6 through 12. Chapters 10 to 12 reuse the slide cards (SSH, SSL, IPsec, Kerberos, WEP, GSM, software flaws, malware, and insecurity in software). Filter by chapter. Separate from the review decks.",
    questions: [...STAMP_BOOK_CH69, ...STAMP_BOOK_CH1012],
  },
  {
    slug: "cs166/homework",
    courseSlug: "cs166",
    section: "homework",
    title: "Homework 6-12 (book problems)",
    kind: "book",
    description: "Worked solutions to Assignments 6 to 12: the assigned Stamp end-of-chapter problems, extra credit included. Filter by chapter.",
    questions: [...HW_ASSIGNMENT_6, ...HW_ASSIGNMENT_7, ...HW_ASSIGNMENT_8, ...HW_ASSIGNMENT_9, ...HW_ASSIGNMENT_10, ...HW_ASSIGNMENT_11, ...HW_ASSIGNMENT_12],
  },
];

const LLM_SECTIONS: DeckDefinition[] = [
  {
    slug: "llm/multiple-choice",
    courseSlug: "llm",
    section: "multiple-choice",
    title: "Multiple Choice",
    kind: "drill",
    notation: "plain",
    description: "Four-option quizzes for every idea in the LLM track, except the Build this project cards, which stay in the original sections. Questions and options shuffle each run. Filter by phase, then go through the tests until the ideas stick.",
    questions: LLM_MULTIPLE_CHOICE,
  },
  {
    slug: "llm/p1-foundations",
    courseSlug: "llm",
    section: "p1-foundations",
    title: "P1 Foundations",
    kind: "book",
    notation: "plain",
    books: ["Mathematics for Machine Learning (Deisenroth, Faisal, Ong)", "Understanding Deep Learning (Simon Prince)", "Build a Large Language Model (From Scratch) (Sebastian Raschka)"],
    description: "Linear algebra and MML, micrograd and backprop, probability and optimizers, makemore, Attention Is All You Need, nanoGPT and RoPE, CS336 assignment 1. Build this cards for every ship goal.",
    questions: LLM_P1_FOUNDATIONS,
  },
  {
    slug: "llm/p2-kernels",
    courseSlug: "llm",
    section: "p2-kernels",
    title: "P2 Kernels and GPUs",
    kind: "book",
    notation: "plain",
    books: ["How to Scale Your Model (Google DeepMind)", "The Ultra-Scale Playbook (Hugging Face)"],
    description: "PyTorch internals, the profiler and torch.compile, the GPU execution and memory model, GPU Puzzles, Triton, and fused softmax and RMSNorm kernels.",
    questions: LLM_P2_KERNELS,
  },
  {
    slug: "llm/p3-architecture",
    courseSlug: "llm",
    section: "p3-architecture",
    title: "P3 Architecture frontier",
    kind: "book",
    notation: "plain",
    books: ["Understanding Deep Learning (Simon Prince)", "Build a Large Language Model (From Scratch) (Sebastian Raschka)"],
    description: "PreNorm, FlashAttention 1 and 2, PI and YaRN, Switch and DeepSeekMoE, linear attention and GLA, Mamba and Mamba-2, DeltaNet and FLA, Gated DeltaNet, Kimi Linear (KDA), Attention Residuals, modded-nanogpt.",
    questions: LLM_P3_ARCHITECTURE,
  },
  {
    slug: "llm/p4-pretraining",
    courseSlug: "llm",
    section: "p4-pretraining",
    title: "P4 Pretraining and scale",
    kind: "book",
    notation: "plain",
    books: ["How to Scale Your Model (Google DeepMind)", "The Ultra-Scale Playbook (Hugging Face)"],
    description: "Kaplan and Chinchilla scaling laws, the Ultra-Scale Playbook (precision, FSDP, parallelism), How to Scale Your Model and inference at scale, FineWeb data work, nanochat, and reading the Kimi K3 report.",
    questions: LLM_P4_PRETRAINING,
  },
  {
    slug: "llm/p5-post-training",
    courseSlug: "llm",
    section: "p5-post-training",
    title: "P5 Post-training",
    kind: "book",
    notation: "plain",
    books: ["RLHF Book (Nathan Lambert)", "Build a Large Language Model (From Scratch) (Sebastian Raschka)"],
    description: "InstructGPT and SFT with TRL, DPO, DeepSeekMath and GRPO, DeepSeek-R1 and reasoning RL. Pair with the RL deep track.",
    questions: LLM_P5_POST_TRAINING,
  },
  {
    slug: "llm/rl",
    courseSlug: "llm",
    section: "rl",
    title: "RL deep track (with P5)",
    kind: "book",
    notation: "plain",
    books: ["Reinforcement Learning: An Introduction (Sutton and Barto)", "Spinning Up in Deep RL (OpenAI)", "RLHF Book (Nathan Lambert)", "Understanding Deep Learning (Simon Prince)"],
    description: "The largest section, studied alongside P5. MDPs, Bellman, the policy gradient theorem from first principles, REINFORCE and RLOO, GAE, actor-critic, TRPO, PPO in full, KL penalties and estimators, reward models, PPO for LLMs, DPO derivation, GRPO and its fixes (Dr. GRPO, DAPO, GSPO), RLVR, reward hacking, entropy collapse, process rewards, environments, importance sampling, and the rollout loop.",
    questions: LLM_RL,
  },
  {
    slug: "llm/p6-evals",
    courseSlug: "llm",
    section: "p6-evals",
    title: "P6 Evals and graders",
    kind: "book",
    notation: "plain",
    books: ["RLHF Book (Nathan Lambert)"],
    description: "lm-evaluation-harness tasks and scoring modes, benchmark statistics, contamination, pass@k, judges, deterministic graders, agentic evals, and evaluating RL environments.",
    questions: LLM_P6_EVALS,
  },
  {
    slug: "llm/p7-interpretability",
    courseSlug: "llm",
    section: "p7-interpretability",
    title: "P7 Interpretability",
    kind: "book",
    notation: "plain",
    books: ["Understanding Deep Learning (Simon Prince)"],
    description: "QK and OV circuits, induction heads, logit lens and activation patching, TransformerLens and ARENA, probes, superposition, Towards Monosemanticity, and sparse autoencoders (L1, TopK, JumpReLU).",
    questions: LLM_P7_INTERPRETABILITY,
  },
  {
    slug: "llm/p8-capstone",
    courseSlug: "llm",
    section: "p8-capstone",
    title: "P8 Research taste and capstone",
    kind: "book",
    notation: "plain",
    description: "Research taste, seeds and ablations, negative results, writing an arXiv-style paper, reproducibility, and the capstone build.",
    questions: LLM_P8_CAPSTONE,
  },
];

const LEETCODE_MASTERY_SECTIONS: DeckDefinition[] = [
  {
    slug: "leetcode/daily",
    courseSlug: "leetcode",
    section: "daily",
    title: "Daily plan",
    kind: "code",
    description: "Prime, encode, retrieve, interleave, then log mistakes.",
    questions: [],
  },
  {
    slug: "leetcode/flashcards",
    courseSlug: "leetcode",
    section: "flashcards",
    title: "Pattern flashcards",
    kind: "code",
    description: "Recognition cues, Python templates, and self-grading for the core patterns.",
    questions: [],
  },
  {
    slug: "leetcode/problems",
    courseSlug: "leetcode",
    section: "problems",
    title: "Problem list",
    kind: "code",
    description: "NeetCode 150 problems grouped by pattern, with LeetCode links.",
    questions: [],
  },
  {
    slug: "leetcode/review",
    courseSlug: "leetcode",
    section: "review",
    title: "Due today",
    kind: "code",
    description: "Spaced review for missed cards and shaky problems.",
    questions: [],
  },
  {
    slug: "leetcode/mistakes",
    courseSlug: "leetcode",
    section: "mistakes",
    title: "Mistake log",
    kind: "code",
    description: "Mistake types and one-line fixes from each attempt.",
    questions: [],
  },
  {
    slug: "leetcode/drill",
    courseSlug: "leetcode",
    section: "drill",
    title: "Mixed drill",
    kind: "code",
    description: "Guess the pattern on a random problem from unlocked patterns.",
    questions: [],
  },
];

const LEETCODE_SECTIONS: DeckDefinition[] = [
  ...LEETCODE_MASTERY_SECTIONS,
  ...LEETCODE_LEVELS.map((level) => ({
    slug: `leetcode/${level.slug}`,
    courseSlug: "leetcode",
    section: level.slug,
    title: level.title,
    kind: "code" as const,
    description: level.description,
    questions: [],
  })),
];


const CS156_SECTIONS: DeckDefinition[] = [
  {
    slug: "cs156/class-22-poll",
    courseSlug: "cs156",
    section: "class-22-poll",
    title: "Class 22 Poll (8 questions)",
    kind: "drill",
    notation: "plain",
    description: "The 8 official Class 22 iClicker questions, in poll order, from the Inference in Bayes Nets / Probabilistic Reasoning Over Time lecture.",
    questions: CS156_CLASS_22_POLL,
  },
  {
    slug: "cs156/bayes-nets-hmm",
    courseSlug: "cs156",
    section: "bayes-nets-hmm",
    title: "Bayes Nets and HMMs",
    kind: "drill",
    notation: "plain",
    description: "Independence in Bayes nets using active and inactive paths, inference by enumeration on the alarm network, Markov chains, the mini-forward algorithm, stationary distributions, and hidden Markov models.",
    questions: CS156_BAYES_NETS_HMM,
  },
];

export const COURSES: Record<string, CourseDefinition> = {
  cs166: {
    slug: "cs166",
    title: "CS 166",
    description: "Information Security. Final review, this semester's Midterm 1 and Midterm 2, the Spring 2011 final, the Stamp book (Chapters 6 to 12), and the Test 2 practice sections.",
    exams: [
      { href: "/cs166/grand-final", label: "GRAND_FINAL" },
      { href: "/cs166/final-spr11/exam", label: "Exam: Spring 2011 Final" },
      { href: "/cs166/midterm-1/exam", label: "Exam: Midterm 1" },
      { href: "/cs166/midterm-2/exam", label: "Exam: Midterm 2" },
    ],
    sections: CS166_SECTIONS,
  },
  cs156: {
    slug: "cs156",
    title: "CS 156",
    description: "Intro to AI. Inference in Bayes nets, Markov chains, and hidden Markov models.",
    sections: CS156_SECTIONS,
  },
  llm: {
    slug: "llm",
    title: "LLM Research: the 9-month scientist track",
    description: "Build your own models and do real research, phase by phase from the 9-month plan. Each section is a book that follows the plan's readings in order, with Build this cards for every ship goal, plus a deep RL track alongside post-training.",
    sections: LLM_SECTIONS,
  },
  leetcode: {
    slug: "leetcode",
    title: "LeetCode",
    description: "Pattern flashcards, a NeetCode 150 problem list, spaced review, a daily plan, a mistake log, and mixed drills, plus coding levels that run Python in the browser.",
    sections: LEETCODE_SECTIONS,
  },
};

const GRAND_FINAL_DECK: DeckDefinition = {
  slug: "cs166/grand-final",
  courseSlug: "cs166",
  section: "grand-final",
  title: "GRAND_FINAL",
  kind: "drill",
  description: "Every multiple choice question from the CS 166 exams, in source order until shuffle is turned on.",
  questions: CS166_GRAND_FINAL,
};

export const DECKS: Record<string, DeckDefinition> = Object.fromEntries(
  [GRAND_FINAL_DECK, ...CS166_SECTIONS, ...CS156_SECTIONS, ...LLM_SECTIONS, ...LEETCODE_SECTIONS].map((section) => [section.slug, section]),
);

export function getCourse(slug: string): CourseDefinition | undefined {
  return COURSES[slug];
}

export function listCourses(): CourseDefinition[] {
  return Object.values(COURSES);
}

export function getDeck(slug: string): DeckDefinition | undefined {
  return DECKS[slug];
}

export function listDecks(): DeckDefinition[] {
  return Object.values(DECKS);
}
