import type { Question } from "../lib/types";

const deck = "CS 166 Midterm 1";
const source = "CS166 Test 1, this semester (crypto). Worked from the exam and Stamp's slides.";

function mc(
  id: string,
  chapter: string,
  topic: string,
  prompt: string,
  choices: string[],
  correctIndex: number,
  why: string,
): Question {
  const letter = String.fromCharCode(65 + correctIndex);
  return {
    id,
    deck,
    source,
    chapter,
    topic,
    prompt,
    choices,
    correctIndex,
    keepChoiceOrder: true,
    answer: `${letter}. ${choices[correctIndex]}`,
    pattern: why,
  };
}

export const CS166_MIDTERM_1: Question[] = [
  mc(
    "1a",
    "Q1",
    "Integrity",
    "1a. (4 points) In cryptography, what is the definition of integrity?",
    [
      "Detect unauthorized reading",
      "Prevent unauthorized reading",
      "Detect unauthorized writing",
      "Prevent unauthorized writing",
    ],
    2,
    "Stamp's definition: integrity means detect unauthorized writing (modification). Prevent unauthorized reading is confidentiality. Preventing writing is access control, not this definition.",
  ),
  mc(
    "1b",
    "Q1",
    "Stream ciphers",
    "1b. (4 points) Modern stream ciphers are a generalization of which type of classic cipher?",
    ["Simple substitution", "One-time pad", "Vigenere", "Codebook"],
    1,
    "A stream cipher stretches a short key into a keystream and uses that keystream like a one-time pad (XOR with the plaintext). The key is short, which is the difference from a true one-time pad.",
  ),
  mc(
    "1c",
    "Q1",
    "ECB",
    "1c. (4 points) A modern block cipher in ECB mode corresponds to which classic cipher?",
    [
      "Simple substitution",
      "One-time pad",
      "Codebook with an additive",
      "Codebook without an additive",
    ],
    3,
    "Stamp's slides: for a fixed key, ECB is the electronic version of a codebook without an additive. The same plaintext block always encrypts to the same ciphertext block. CBC is the one he compares to a codebook with an additive.",
  ),
  mc(
    "1d",
    "Q1",
    "CBC",
    "1d. (4 points) Which formula is associated with CBC mode encryption?",
    [
      "$C_i = E(P_i, K)$",
      "$C_i = C_{i-1} \\oplus E(P_i, K)$",
      "$C_i = P_i \\oplus E(IV + i, K)$",
      "$C_i = E(P_i \\oplus C_{i-1}, K)$",
    ],
    3,
    "D is CBC, with $C_{-1} = IV$: encrypt the plaintext XORed with the previous ciphertext. A is ECB. C is counter mode. B XORs outside the encryption, which is neither.",
  ),
  mc(
    "1e",
    "Q1",
    "MAC",
    "1e. (4 points) Why does a MAC work as a cryptographic integrity check?",
    [
      "Errors propagate in CBC mode encryption",
      "Errors propagate in ECB mode encryption",
      "Errors propagate in ECB mode decryption",
      "Errors propagate in CBC mode decryption",
    ],
    0,
    "A MAC is the last block of CBC encryption. Change any plaintext block and, when Bob recomputes the CBC encryption, that change reaches the final block, so the MAC no longer matches. CBC decryption does the opposite: a ciphertext error dies out after the next block. ECB does not chain, so a change in one block never reaches a later MAC block.",
  ),
  mc(
    "1f",
    "Q1",
    "Feistel",
    "1f. (4 points) Which of the following define one round of Feistel cipher encryption?",
    [
      "$C_i = P_i \\oplus E(IV, K)$",
      "$C_i = C_{i-1} \\oplus E(P_i, K)$, where $C_{-1} = IV$",
      "$R_{i-1} = L_i$ and $L_{i-1} = R_i \\oplus F(R_{i-1}, K_i)$",
      "$L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus F(R_{i-1}, K_i)$",
    ],
    3,
    "Encryption is $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus F(R_{i-1}, K_i)$. C is one round of decryption, run from the ciphertext back toward the plaintext. A and B are not Feistel rounds.",
  ),
  mc(
    "1g",
    "Q1",
    "RSA",
    "1g. (4 points) RSA is based on what hard mathematical problem?",
    ["Discrete log", "Factoring", "Knapsack", "Lattice reduction"],
    1,
    "RSA is built on factoring $N = pq$. Discrete log is Diffie-Hellman and ElGamal. The knapsack cryptosystem is the knapsack problem, and lattice reduction is an attack on that system, not the basis of RSA.",
  ),
  mc(
    "1h",
    "Q1",
    "RSA numbers",
    "1h. (4 points) Alice's RSA public key is $(N, e) = (91, 5)$. Which of the following is not true?",
    ["$\\{3\\}_{Alice} = 61$", "$d = 41$", "$p = 7$ and $q = 13$", "$d = 29$"],
    1,
    "$N = 91 = 7 \\cdot 13$, so C is true and $\\phi(N) = 6 \\cdot 12 = 72$. Then $5 \\cdot 29 = 145 \\equiv 1 \\pmod{72}$, so $d = 29$ and D is true. $3^5 = 243 \\equiv 61 \\pmod{91}$, so A is true. $5 \\cdot 41 = 205 \\equiv 61 \\pmod{72}$, not 1, so \"$d = 41$\" is the false statement. (41 does decrypt messages coprime to 91, because $\\lambda(91) = 12$ and $41 \\equiv 29 \\pmod{12}$. The private exponent in this class is the inverse mod $\\phi(N)$, which is 29.)",
  ),
  mc(
    "1i",
    "Q1",
    "Knapsack",
    "1i. (4 points) If $S = (2, 3, 7, 16)$, $m = 5$, and $n = 31$, what is the knapsack public key?",
    ["$(2, 3, 7, 15)$", "$(10, 15, 41, 31)$", "$(10, 15, 14, 3)$", "$(10, 15, 4, 18)$"],
    3,
    "The public key is $t_i = m s_i \\bmod n$. $5 \\cdot 2 = 10$, $5 \\cdot 3 = 15$, $5 \\cdot 7 = 35 \\equiv 4 \\pmod{31}$, $5 \\cdot 16 = 80 \\equiv 18 \\pmod{31}$. So $(10, 15, 4, 18)$. $S$ is superincreasing and $\\gcd(5, 31) = 1$, so this is a legal private-to-public conversion. A is almost the private key. B forgot to reduce mod 31.",
  ),
  mc(
    "1j",
    "Q1",
    "Non-repudiation",
    "1j. (4 points) Which of the following provides both an integrity check and non-repudiation?",
    ["Digital signature", "HMAC", "Tegridy Farms", "MAC"],
    0,
    "A signature is $[h(M)]_{Alice}$. Only Alice has the private key, so it is an integrity check she cannot deny. A MAC or HMAC also checks integrity, but both parties share the key, so either of them could have produced it. That is not non-repudiation.",
  ),
  mc(
    "1k",
    "Q1",
    "Certificate",
    "1k. (4 points) Someone claiming to be Alice sends Bob a digital certificate containing $(M, S)$, where $M =$ (Alice, Alice's public key), $S = [h(M)]_{CA}$, and CA is a certificate authority. Assuming that Bob trusts the CA, how does Bob verify the certificate?",
    [
      "Bob computes $[M]_{CA}$ and $h(S)$ and verifies that they are equal",
      "Bob computes $[S]_{CA}$ and $h(M)$ and verifies that they are equal",
      "Bob computes $\\{M\\}_{CA}$ and $h(S)$ and verifies that they are equal",
      "Bob computes $\\{S\\}_{CA}$ and $h(M)$ and verifies that they are equal",
    ],
    3,
    "The CA signed the hash: $S = [h(M)]_{CA}$. Bob applies the CA's public key and checks $\\{S\\}_{CA} = h(M)$. He can compute $h(M)$ himself. He does not have the CA's private key, so A and B are impossible, and encrypting $M$ does not check a signature.",
  ),
  mc(
    "1l",
    "Q1",
    "Certificate sender",
    "1l. (4 points) Assuming that Bob trusts the certificate authority (CA), after Bob verifies the signature on the certificate, what does Bob then know about the sender of the certificate?",
    [
      "The sender is Trudy",
      "The sender is Alice",
      "The sender is really cool, just like your CS166 professor",
      "Nothing",
    ],
    3,
    "A valid certificate says the CA stands behind the binding of that name to that public key. Certificates are public. Anyone, including Trudy, can send Alice's certificate. Verifying it says nothing about who handed it to Bob.",
  ),
  mc(
    "1m",
    "Q1",
    "Birthday problem",
    "1m. (4 points) Suppose that the secure cryptographic hash function $h$ generates an $n$-bit output. According to the birthday problem, about how many hashes must you compute before you expect to find 10 collisions?",
    ["$2^{n/2}$", "$\\sqrt{10} \\cdot 2^{n/2}$", "$2^{n}$", "$10 \\cdot 2^{n/2}$"],
    1,
    "One collision shows up at about $2^{n/2}$ hashes. The number of colliding pairs grows with the square of the number of hashes, so 10 collisions costs about $\\sqrt{10}$ times as many hashes, not 10 times. $2^n$ is a preimage search. The constant inside the square root depends on whether you use $k^2/2^n$ or $k^2/2^{n+1}$; $\\sqrt{20}\\cdot 2^{n/2}$ is not an option, and B is the choice with the right dependence.",
  ),
  mc(
    "1n",
    "Q1",
    "Cryptocurrency",
    "1n. (4 points) This problem deals with the blockchain based cryptocurrency discussed in class and in the homework. Why are transaction numbers required?",
    [
      "So that the bank can verify the order of the transactions",
      "So that miners know the order of the transactions",
      "To prevent Alice from accidentally signing an invalid transaction",
      "To prevent Trudy from duplicating a transaction",
    ],
    3,
    "Alice signs the transaction, including its number. Without a fresh number inside the signature, Trudy can resubmit an old signed payment and spend the same coins again. Order of transactions is a separate field of the chain. The number's job here is to stop that duplicate.",
  ),
  mc(
    "1o",
    "Q1",
    "Miners",
    "1o. (4 points) This problem deals with the blockchain based cryptocurrency discussed in class and in the homework. Why are miners called miners?",
    [
      "Their work generates new money, analogous to mining for gold",
      "They use their computing power to double-spend, thereby breaking the system",
      "They are under the legal drinking age",
      "They can break the system, analogous to the way miners break rocks",
    ],
    0,
    "The reward for the proof of work creates new coins. That is the gold-mining analogy. Miners are what keeps a double-spend from winning, not what causes it.",
  ),
  {
    id: "2a",
    deck,
    source,
    chapter: "Q2",
    topic: "MAC formula",
    prompt:
      "2a. (part of 10 points) Give the formula or formulas used to compute a MAC.\n\nAlice and Bob share a symmetric key K. The exam's message uses plaintext blocks P0, P1, P2, P3 (the stem says \"three\" blocks and then lists these four). Alice sends IV, P0, P1, P2, P3, and the MAC.",
    answer:
      "The MAC is the CBC residue. With $C_{-1} = IV$,\n$C_i = E(P_i \\oplus C_{i-1}, K)$ for $i = 0, 1, 2, 3$,\nand the MAC is $C_3$.\nExpanded:\n$C_0 = E(IV \\oplus P_0, K)$\n$C_1 = E(C_0 \\oplus P_1, K)$\n$C_2 = E(C_1 \\oplus P_2, K)$\n$C_3 = E(C_2 \\oplus P_3, K) = MAC$",
    pattern: "MAC = last block of CBC encryption. Only the final ciphertext block is kept.",
  },
  {
    id: "2b",
    deck,
    source,
    chapter: "Q2",
    topic: "MAC detects a change",
    prompt:
      "2b. (part of 10 points) Alice and Bob share K. Alice sends IV, P0, P1, P2, P3, and the MAC from part (a). Trudy changes P2 to some other block X. Show that when Bob verifies the MAC, he detects the change.",
    answer:
      "Bob recomputes the CBC residue with K.\n$C_0 = E(IV \\oplus P_0, K)$ is unchanged.\n$C_1 = E(C_0 \\oplus P_1, K)$ is unchanged.\n$C_2' = E(C_1 \\oplus X, K)$. Since $X \\neq P_2$ and E is one-to-one for a fixed key, $C_2' \\neq C_2$.\n$C_3' = E(C_2' \\oplus P_3, K)$. The input differs from $C_2 \\oplus P_3$, so $C_3' \\neq C_3$.\nBob compares $C_3'$ to the MAC Alice sent and they differ, so he rejects the message. Trudy cannot recompute a matching MAC without K.",
    pattern: "A change at P2 reaches C2 and then C3. The received MAC was computed from the old C3.",
  },
  {
    id: "3a",
    deck,
    source,
    chapter: "Q3",
    topic: "Collision resistance",
    prompt:
      "3a. (part of 10 points) A secure cryptographic hash must provide compression, be efficient, be one-way, and provide both weak and strong collision resistance. Define weak collision resistance and strong collision resistance.",
    answer:
      "Weak collision resistance: given a message x, it is infeasible to find any y different from x with h(y) = h(x).\nStrong collision resistance: it is infeasible to find any pair of distinct messages x and y with h(x) = h(y).\nWeak gives you a target message. Strong lets you hunt for any colliding pair, which is the birthday attack.",
    pattern: "Weak: second preimage, the message is given. Strong: any collision at all.",
  },
  {
    id: "3b",
    deck,
    source,
    chapter: "Q3",
    topic: "Hash length",
    prompt:
      "3b. (part of 10 points) A system uses a secure symmetric cipher and a cryptographic hash. The symmetric cipher has an N-bit key. How many bits of output should the hash produce so that the work to attack the hash is roughly the work to attack the cipher?",
    answer:
      "2N bits.\nExhaustive search of the cipher is about $2^N$ (Stamp's slides use the expected $2^{N-1}$). The attack that matters on the hash is a birthday search for a strong collision, about $2^{n/2}$ hashes. Set $n/2 = N$, so $n = 2N$.\nMatching $2^{N-1}$ exactly gives $n = 2N - 2$, which is the same design rule: about twice the key length. Weak collision resistance would only need about N bits, but strong collision resistance is the easier break, so the output has to cover that.",
    pattern: "Birthday attack is 2^{n/2}. Match an N-bit key with about 2N bits of hash.",
  },
  {
    id: "4",
    deck,
    source,
    chapter: "Q4",
    topic: "Online bids",
    prompt:
      "4. (10 points) Design a secure method for Alice, Bob, and Charlie to place bids online. You may use a secure hash h. You may not use a symmetric cipher, a symmetric key, or any public-key operation. The method from class and the text (each person posts h of their bid, then everyone opens the bids) is insecure.",
    answer:
      "The class method fails because a bid is a small integer. After Alice posts h(A), anyone hashes the plausible dollar amounts and learns A before bidding. Collision resistance does not save it; the input is guessable.\nFix, still using only h:\n1. Each person picks their bid and a long random string r (128 bits or more; too long to guess).\n2. They all post commitments before anyone opens: Alice posts h(Alice, A, rA), and Bob and Charlie do the same with their own names, bids, and random strings. The name is inside the hash so copying someone else's commitment does not let you open it as your bid.\n3. After all three commitments are posted, each person reveals (name, bid, r). The others recompute the hash and check that it matches the commitment.\n4. The highest opened bid wins. A person who never opens is out.\nThe random string makes a forward search infeasible (one-way hash, huge input). Strong collision resistance, or even weak collision resistance against the posted commitment, stops someone from opening a different bid later.",
    pattern: "Hash the bid with a long random string and the bidder's name. Post every commitment before any opening.",
  },
  {
    id: "5a",
    deck,
    source,
    chapter: "Q5",
    topic: "Steganography",
    prompt:
      "5a. (part of 10 points) In class we discussed a steganographic method for hiding information in uncompressed image files. Where is the information hidden?",
    answer:
      "In the low-order bits of the RGB color bytes. An uncompressed image stores 8 bits each of red, green, and blue per pixel. Flipping the least significant bit changes the color by so little that a person does not see it, and a program can still read those bits back.",
    pattern: "Least significant bits of the uncompressed RGB bytes.",
  },
  {
    id: "5b",
    deck,
    source,
    chapter: "Q5",
    topic: "Stego is not robust",
    prompt:
      "5b. (part of 10 points) Why is this image steganography not robust? How can Trudy attack it so that communication becomes impossible, without a visible change to the images?",
    answer:
      "The hidden bits are exactly the bits that do not matter to the eye. Trudy overwrites, flips, or randomizes the low-order RGB bits of every pixel. The picture looks the same, and the hidden message is gone, so Alice and Bob cannot communicate. She does not need to know the message. Lossy recompression does the same thing, but randomizing the low-order bits is enough on its own.",
    pattern: "Randomize the LSBs. Invisible to people, fatal to the hidden channel.",
  },
  {
    id: "extra",
    deck,
    source,
    chapter: "Extra credit",
    topic: "Signature birthday attack",
    prompt:
      "Extra credit. (5 points) h outputs n bits. Trudy wants Alice to sign an evil message E that Alice will not sign. She also has an innocent message I that Alice will sign. She makes m innocent variants I_i, all meaning the same thing as I, and M evil variants E_j, all meaning the same thing as E. She hashes every variant, m + M hashes in all. What is the smallest number of hashes for which she can expect a collision h(E_j) = h(I_i) for some i and j?",
    answer:
      "$2^{n/2 + 1}$, that is $2 \\cdot 2^{n/2}$.\nA cross-collision between the two sets is expected when $m \\cdot M \\approx 2^n$ (about one expected match among the mM pairs). The sum m + M, given that product, is smallest when $m = M = 2^{n/2}$. The total is $2^{n/2} + 2^{n/2} = 2^{n/2 + 1}$.\nAn unbalanced split is worse: one innocent variant and $2^n$ evil variants uses about $2^n$ hashes. Trudy then gets Alice to sign the matching innocent variant. That signature is also a valid signature on the evil variant, because both hash to the same value.",
    pattern: "Balance the two sets at 2^{n/2} each. Total work 2^{n/2+1}, not 2^{n/2}.",
  },
];
