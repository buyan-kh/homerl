import type { Question } from "../lib/types";
import { AUSTIN_EXAM2 } from "./austin-exam2";
import { CS166_MIDTERM_1 } from "./cs166-midterm-1";
import { CS166_MIDTERM_2 } from "./cs166-midterm-2";

const deck = "GRAND_FINAL";

function isChoice(question: Question) {
  return (
    Array.isArray(question.choices) &&
    question.choices.length >= 2 &&
    (typeof question.correctIndex === "number" || (question.correctIndices?.length ?? 0) > 0)
  );
}

function tagged(question: Question, id: string, examTag: string): Question {
  return { ...question, id, examTag, deck };
}

function fingerprint(question: Question) {
  const norm = (text: string) => text.replace(/\s+/g, " ").trim().toLowerCase();
  return `${norm(question.prompt)}||${(question.choices ?? []).map(norm).join("|")}`;
}

function single(
  id: string,
  examTag: string,
  prompt: string,
  choices: string[],
  correctIndex: number,
  key: string,
): Question {
  const letter = String.fromCharCode(65 + correctIndex);
  return {
    id,
    deck,
    examTag,
    source: examTag,
    prompt,
    choices,
    correctIndex,
    keepChoiceOrder: true,
    answer: key.startsWith(letter) ? key : `${letter}. ${key}`,
    pattern: key,
  };
}

function multi(
  id: string,
  examTag: string,
  prompt: string,
  choices: string[],
  correctIndices: number[],
  key: string,
): Question {
  return {
    id,
    deck,
    examTag,
    source: examTag,
    prompt,
    choices,
    correctIndices,
    keepChoiceOrder: true,
    answer: key,
    pattern: key,
  };
}

const midterm1 = CS166_MIDTERM_1.filter(isChoice).map((question) =>
  tagged(question, `m1-${question.id}`, `Midterm 1 Q${question.id}`),
);

const midterm2 = CS166_MIDTERM_2.filter(isChoice).map((question) =>
  tagged(question, `m2-${question.id}`, `Midterm 2 Q${question.id}`),
);

const austinById = new Map(AUSTIN_EXAM2.map((question) => [question.id, question]));

function splitStem(prompt: string) {
  const lines = prompt.split("\n");
  const firstOption = lines.findIndex((line) => /^[A-E]\.\s/.test(line));
  const stem = (firstOption < 0 ? lines : lines.slice(0, firstOption)).join("\n").trim();
  const choices = (firstOption < 0 ? [] : lines.slice(firstOption)).map((line) => line.replace(/^[A-E]\.\s*/, ""));
  return { stem, choices };
}

function austinSelect(id: string, tag: string, indices: number[]): Question {
  const source = austinById.get(id);
  if (!source) throw new Error(id);
  const { stem, choices } = splitStem(source.prompt);
  return multi(`austin-${id}`, tag, stem, choices, indices, source.answer);
}

function austinOne(id: string, tag: string, correctIndex: number): Question {
  const source = austinById.get(id);
  if (!source) throw new Error(id);
  const { stem, choices } = splitStem(source.prompt);
  return single(`austin-${id}`, tag, stem, choices, correctIndex, source.answer);
}

const austin: Question[] = [
  austinSelect("austin-1", "Austin 1", [0, 3]),
  austinSelect("austin-2", "Austin 2", [0, 3, 4]),
  austinSelect("austin-3", "Austin 3", [1, 3, 4]),
  austinSelect("austin-4", "Austin 4", [1, 3]),
  austinSelect("austin-5", "Austin 5", [0, 3, 4]),
  austinSelect("austin-6", "Austin 6", [0, 1, 2]),
  austinOne("austin-9a", "Austin 9a", 0),
  austinOne("austin-9b", "Austin 9b", 2),
  austinOne("austin-11b", "Austin 11b", 2),
  austinSelect("austin-12", "Austin 12", [0, 1, 2]),
];

const seen = new Set(midterm2.map(fingerprint));

const test1bAll: Question[] = [
  single(
    "t1b-1",
    "Test 1 (B) Q1",
    "1. (3 points) Authentication is designed to answer the question:",
    [
      "Are you who you say you are?",
      "Who do you think you are?",
      "Are you allowed to do that?",
      "Who are you?",
    ],
    0,
    "Authentication is \"are you who you say you are?\" Identification is \"who are you?\"",
  ),
  single(
    "t1b-2",
    "Test 1 (B) Q2",
    "2. (3 points) The authentication problem is easier than the identification problem because for authentication",
    [
      "we have a 1-to-many comparison and uncooperative subjects",
      "we have a 1-to-1 comparison and cooperative subjects",
      "we have a 1-to-many comparison and cooperative subjects",
      "we have a 1-to-1 comparison and uncooperative subjects",
    ],
    1,
    "Authentication is one comparison against a cooperative subject. Identification is 1-to-many.",
  ),
  single(
    "t1b-3",
    "Test 1 (B) Q3",
    "3. (3 points) When authenticating a human to a machine, the \"something you know\" form of authentication is synonymous with",
    ["passwords", "biometrics", "public key cryptography", "symmetric key cryptography"],
    0,
    "Something you know is a password. Something you are is a biometric.",
  ),
  single(
    "t1b-4",
    "Test 1 (B) Q4",
    "4. (3 points) When hashing passwords, what is a \"salt\"?",
    [
      "A tasty condiment that is popular at lunch time",
      "Non-random bits that we use to initialize a machine learning algorithm",
      "Randomly-generated bits that are hashed with a password",
      "Randomly-generated bits that we use as an IV when encrypting passwords",
    ],
    2,
    "A salt is random bits hashed with the password and stored with the hash. It is not used to encrypt the password.",
  ),
  single(
    "t1b-5",
    "Test 1 (B) Q5",
    "5. (3 points) When attempting to attack passwords, suppose that Trudy has a dictionary of N common passwords and she obtains a password file containing a substantial number of (salted) hashed passwords. Let p be the probability that a given password is contained in Trudy's dictionary. Under reasonable assumptions, the expected work (i.e., the number of hashes) for Trudy to crack a password can be approximated by",
    ["p^2 / N", "p / N", "pN", "N / p"],
    3,
    "Salted, any password in a large file: work is about N/p.",
  ),
  single(
    "t1b-6",
    "Test 1 (B) Q6",
    "6. (3 points) With respect to biometrics, why is the equal error rate useful?",
    [
      "It enables us to compare different types of biometric systems",
      "This is a trick question, as it has nothing to do with biometrics",
      "It tells us the best way to set the internal parameters of a biometric system",
      "It is the rate at which Trudy will be able to break a biometric system in practice",
    ],
    0,
    "Equal error rate is one number for comparing biometrics. A real system often does not operate at that point.",
  ),
  single(
    "t1b-7",
    "Test 1 (B) Q7",
    "7. (3 points) In terms of Lampson's Access Control Matrix, capabilities (or C-lists) correspond to",
    ["Main diagonal entries", "Rows", "Anti-diagonal entries", "Columns"],
    1,
    "Capabilities are rows. Access control lists are columns.",
  ),
  single(
    "t1b-8",
    "Test 1 (B) Q8",
    "8. (3 points) Conceptually, a stateful packet filter firewall operates at the",
    ["Application layer", "Link layer", "Transport layer", "Network layer"],
    2,
    "A plain packet filter is network layer. A stateful packet filter is transport layer.",
  ),
  single(
    "t1b-9",
    "Test 1 (B) Q9",
    "9. (3 points) The ARP cache poisoning attack relies on the fact that",
    ["ARP uses TCP", "ARP is a stateless protocol", "ARP uses UDP", "ARP is a stateful protocol"],
    1,
    "ARP keeps no record of requests, so a host accepts a forged reply.",
  ),
  single(
    "t1b-10",
    "Test 1 (B) Q10",
    "10. (3 points) The primary advantage of a packet-switched network (as compared to a circuit-switched network) is:",
    [
      "A dedicated physical circuit is established for each connection",
      "IPv6 addresses are bigger than IPv4 addresses",
      "More efficient use of the bandwidth",
      "Lower complexity",
    ],
    2,
    "Packets share the links, so bandwidth is not reserved for idle connections.",
  ),
  single(
    "t1b-11",
    "Test 1 (B) Q11",
    "11. (3 points) In the client-server networking model, the client",
    ["speaks French", "speaks first", "speaks second", "speaks loudest"],
    1,
    "The client opens the conversation. The server responds.",
  ),
  single(
    "t1b-12",
    "Test 1 (B) Q12",
    "12. (3 points) IPv6 is said to be \"bigger and better\" than IPv4 because",
    [
      "IPv6 has a bigger address space and better transport layer protocols",
      "IPv6 has bigger muscles and better hair",
      "IPv6 has a bigger address space and better application layer protocols",
      "IPv6 has a bigger address space and better security",
    ],
    3,
    "128-bit addresses, and IPsec was part of the IPv6 design. Transport and application protocols did not change.",
  ),
  single(
    "t1b-13",
    "Test 1 (B) Q13",
    "13. (3 points) Why is authentication over a network more challenging than authentication on a standalone computer?",
    [
      "On a network, Trudy can insert, delete, replay, and modify messages",
      "The equal error rate does not apply when authenticating over a network",
      "Over a network, two-factor authentication is not possible",
      "This is a trick question, as authentication is the same in any case",
    ],
    0,
    "A network attacker can insert, delete, replay, and modify messages.",
  ),
  single(
    "t1b-14",
    "Test 1 (B) Q14",
    "14. (3 points) What is the purpose of a nonce in a security protocol?",
    [
      "Make sure that the session key is secure",
      "Integrity",
      "Confidentiality",
      "Prevent a replay attack",
    ],
    3,
    "A nonce, like a timestamp, is there to stop replay.",
  ),
  single(
    "t1b-15",
    "Test 1 (B) Q15",
    "15. (3 points) Recall that in a replacement attack, Trudy replaces something in the protocol. When designing a protocol, how do we prevent such attacks?",
    [
      "Use an IV and a timestamp",
      "Make sure that Alice and Bob do something different",
      "Require an integrity check",
      "Use a nonce or a timestamp",
    ],
    2,
    "An integrity check stops Trudy from swapping a field. Different actions stop reflection, and a nonce stops replay.",
  ),
  single(
    "t1b-16",
    "Test 1 (B) Q16",
    "16. (3 points) Recall the Fiat-Shamir zero knowledge protocol. Suppose that someone claiming to know the secret S passes one iteration of the protocol. What is the probability that this user actually knows S?",
    ["1/2", "3/4", "7/8", "1"],
    0,
    "A cheater who guesses the one-bit challenge still passes one round with probability 1/2.",
  ),
];

const test1b = test1bAll.filter((question) => !seen.has(fingerprint(question)));

const finalB: Question[] = [
  multi(
    "fb-1",
    "Final (B) Q1",
    "1. (5 points) Select all of the following true statements about malware.",
    [
      "An advantage of flash worms is that they are easy to implement.",
      "The main advantage of signature detection is its ability to detect previously unseen variants of malware.",
      "Anomaly detection for malware looks for changes to the file system as a possible sign of new malware.",
      "A backdoor is a type of virus that spreads over the network.",
      "Signature detection for malware looks for patterns of bits that identify known malware.",
    ],
    [2, 4],
    "C and E. Stamp lists unexpected file changes as one anomaly signal, and a signature is a known bit pattern. Close call: hashing files and comparing them is change detection, which is the neighboring method.",
  ),
  multi(
    "fb-2",
    "Final (B) Q2",
    "2. (5 points) Select all of the following true statements about computer viruses.",
    [
      "A computer virus is a program that explicitly copies itself.",
      "Polymorphic viruses encrypt the payload of the virus.",
      "According to some definitions, a computer virus modifies other programs to include a possibly modified version of itself.",
      "Metamorphic viruses rely on encryption to evade signature detection.",
      "Change detection is the most widely used method of identifying computer viruses.",
    ],
    [1, 2],
    "B and C. Polymorphic malware encrypts the body. Cohen's definition is the modified copy inside another program. Close call: Stamp calls a virus passive and a worm the program that copies itself, so A is not the one to select.",
  ),
  multi(
    "fb-3",
    "Final (B) Q3",
    "3. (5 points) Select all of the following true statements about digital rights management (DRM) and the Next Generation Secure Computing Base (NGSCB).",
    [
      "Attestation in NGSCB is the authentication of \"things\".",
      "Only software-based DRM systems can protect the \"analog hole\".",
      "Anti-reversing techniques such as anti-disassembly and anti-debugger techniques can be used to slow down an attacker reversing a DRM system.",
      "NGSCB provides a secure path, which can prevent attacks like a screen capture.",
      "The Nexus is the only component in the trusted computing base (TCB) of NGSCB.",
    ],
    [0, 2, 3],
    "A, C, and D. Attestation authenticates software and hardware. Anti-reversing only slows an attacker. The secure path is there so the untrusted OS cannot capture the screen. The Nexus is not the whole TCB.",
  ),
  multi(
    "fb-4",
    "Final (B) Q4",
    "4. (5 points) Select all of the following true statements about taint analysis and information flow analysis.",
    [
      "Taint analysis is primarily concerned with confidentiality.",
      "Information flow analysis guarantees non-interference, meaning that public outputs do not depend on private inputs.",
      "Secure multi-execution guarantees non-interference by running the same program (slightly modified) twice.",
      "Only static information flow analysis is effective.",
      "Languages like Perl and Ruby provide a taint mode to prevent untrusted strings from corrupting sensitive information like SQL queries.",
    ],
    [1, 2, 4],
    "B, C, and E. Non-interference is the confidentiality claim. Secure multi-execution runs a high copy and a low copy. Perl and Ruby taint mode is an integrity check on untrusted strings. Taint analysis itself is that integrity check, not confidentiality.",
  ),
  multi(
    "fb-5",
    "Final (B) Q5",
    "5. (5 points) Select all of the following true statements about stream ciphers and block ciphers.",
    [
      "Block ciphers are more commonly implemented in software.",
      "Block ciphers are generally preferred over stream ciphers when used on noisy channels.",
      "Stream ciphers can be considered an advanced version of the classic codebook ciphers.",
      "Cipher block chaining (CBC) mode can be used to give a block cipher some of the characteristics of a stream cipher.",
      "Electronic codebook (ECB) mode should never be used for block ciphers.",
    ],
    [0, 4],
    "A and E. Block ciphers are the usual software choice, and ECB repeats blocks so it should not be used. Close call: Stamp calls counter mode, not CBC, the way to make a block cipher act like a stream cipher, and a stream cipher is a one-time pad, not a codebook.",
  ),
];

export const CS166_GRAND_FINAL: Question[] = [...midterm1, ...midterm2, ...austin, ...test1b, ...finalB];

for (const question of CS166_GRAND_FINAL) {
  const count = question.choices?.length ?? 0;
  if (count < 2) throw new Error(`GRAND_FINAL ${question.id} has no options`);
  const indices = question.correctIndices ?? (typeof question.correctIndex === "number" ? [question.correctIndex] : []);
  if (indices.length === 0 || indices.some((index) => index < 0 || index >= count)) {
    throw new Error(`GRAND_FINAL ${question.id} has a bad correct index`);
  }
}
