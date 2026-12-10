import type { Question } from "../lib/types";

const deck = "CS 166 Midterm 2";
const source =
  "This semester's authentication exam. The file is headed CS166 Test 1; the topics are Test 2. Worked from the exam, Stamp's slides, and the official Test 2 review.";

function mc(
  id: string,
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
    chapter: `Q${id}`,
    topic,
    prompt,
    choices,
    correctIndex,
    keepChoiceOrder: true,
    answer: `${letter}. ${choices[correctIndex]}`,
    pattern: why,
  };
}

export const CS166_MIDTERM_2: Question[] = [
  mc(
    "1",
    "Something you are",
    "1. (3 points) When authenticating a human to a machine, the \"something you are\" form of authentication is synonymous with",
    ["public key cryptography", "passwords", "biometrics", "symmetric key cryptography"],
    2,
    "Something you know is a password. Something you have is a token or a key. Something you are is a biometric: fingerprint, iris, hand, voice.",
  ),
  mc(
    "2",
    "Identification",
    "2. (3 points) In the identification problem, we attempt to answer the question:",
    [
      "Are you allowed to do that?",
      "Who are you?",
      "Who do you think you are?",
      "Are you who you say you are?",
    ],
    1,
    "Identification asks who you are: a 1-to-many comparison. Authentication asks \"are you who you say you are?\" (1-to-1). Authorization asks \"are you allowed to do that?\"",
  ),
  mc(
    "3",
    "Passwords vs biometrics",
    "3. (3 points) What are the primary advantages of passwords over biometrics?",
    [
      "cost and easier to reset",
      "convenience and improved security",
      "cost and improved security",
      "convenience and increased complexity",
    ],
    0,
    "Passwords are cheap, and if one is stolen you pick a new one. You cannot reset a fingerprint, and the reader and enrollment are more expensive. Passwords are not the more secure of the two in general, which knocks out B and C.",
  ),
  mc(
    "4",
    "Authorization",
    "4. (4 points) Authorization deals with the following question:",
    [
      "What are you doing?",
      "Are you who you say you are?",
      "Are you allowed to do that?",
      "Who do you think you are?",
    ],
    2,
    "Authorization is the access decision after you know who the subject is. \"Are you who you say you are?\" is authentication. \"Who are you?\" is identification.",
  ),
  mc(
    "5",
    "Cracking work",
    "5. (3 points) Trudy has a dictionary of N common passwords and a password file with a substantial number of salted hashes. Let p be the probability that a given password is in her dictionary. Under reasonable assumptions, the expected number of hashes to crack a password is about",
    ["$pN$", "$p/N$", "$p^2/N$", "$N/p$"],
    3,
    "This is Case IV with salt: she will take any password in a large file, and each hash is good for only one user. The book's rule of thumb is work ≈ (dictionary size) / p = N/p. Most of the work is the failed dictionaries before the hit, so you divide by the hit probability rather than multiply.",
  ),
  mc(
    "6",
    "Salt",
    "6. (3 points) When hashing passwords, why is it a good idea to always salt the passwords?",
    [
      "Salted passwords never need to be updated",
      "Salting makes everything taste better, including passwords",
      "Salting makes password verification more efficient",
      "Salting makes forward search attacks more difficult",
    ],
    3,
    "The official wording: a salt makes a forward search more difficult. A precomputed hashed dictionary no longer matches, and Trudy must redo the dictionary for each user's salt. Verification is not faster, and salted hashes still have to be updated when the password changes.",
  ),
  mc(
    "7",
    "Equal error rate",
    "7. (3 points) With respect to biometrics, what is the equal error rate?",
    [
      "The rate at which Alice cannot authenticate as herself",
      "The point at which the insult rate equals the fraud rate",
      "The rate at which Trudy can authenticate as Alice",
      "The rate at which your professor cannot correctly answer his own questions",
    ],
    1,
    "Fraud rate: Trudy is accepted as Alice. Insult rate: the real Alice is rejected. Tightening the match lowers fraud and raises insults. The equal error rate is the threshold where those two rates are equal. A is the insult rate alone. C is the fraud rate alone.",
  ),
  mc(
    "8",
    "ACLs",
    "8. (3 points) In terms of Lampson's access control matrix, access control lists (ACLs) correspond to",
    ["Main diagonal entries", "Rows", "Columns", "Anti-diagonal entries"],
    2,
    "Rows are subjects, so a row is that subject's capability list (C-list). Columns are objects, so a column is the object's ACL. The official review states it that way: capabilities are rows, ACLs are columns.",
  ),
  mc(
    "9",
    "Packet filter",
    "9. (3 points) Conceptually, a packet filter firewall operates at the",
    ["Link layer", "Transport layer", "Application layer", "Network layer"],
    3,
    "Packet filter: network layer (IP addresses, and often ports, but the conceptual home in this course is the network layer). A stateful packet filter is transport. An application proxy is the application layer.",
  ),
  mc(
    "10",
    "SYN flood",
    "10. (3 points) A denial of service (DoS) attack against the TCP 3-way handshake relies on the fact that",
    [
      "the 3-way handshake protocol is stateful protocol",
      "the 3-way handshake protocol is slow",
      "the 3-way handshake is inefficient",
      "the 3-way handshake protocol is a stateless protocol",
    ],
    0,
    "The server must remember each half-open SYN until the ACK arrives. A flood of SYNs exhausts that state. A stateless handshake would have nothing to fill up. Speed is not the reason the attack works.",
  ),
  mc(
    "11",
    "Transport layer",
    "11. (3 points) Two important protocols at the transport layer are",
    ["HTML and SMTP", "TCP and UDP", "TCP and ARP", "DNS and SMTP"],
    1,
    "TCP and UDP are the transport protocols in this stack. HTML, SMTP, and DNS are application protocols. ARP is link layer, used to map an IP address to a MAC address.",
  ),
  mc(
    "12",
    "IPv6",
    "12. (3 points) On paper, IPv6 is far superior to IPv4, yet adoption of IPv6 has been slow. Why is this the case?",
    [
      "IPv6 has too small of an address space",
      "Security in IPv4 is better",
      "IPv6 is incompatible with the IPSec security protocol",
      "Migrating from IPv4 to IPv6 is difficult",
    ],
    3,
    "IPv6's address space is the large one (128 bits). IPsec was designed with IPv6 in mind. The practical problem is that the installed IPv4 network does not speak IPv6, so moving is a long dual-stack migration rather than a flag day.",
  ),
  mc(
    "13",
    "Network authentication",
    "13. (3 points) Why is authentication over a network more challenging than authentication on a standalone computer?",
    [
      "The equal error rate does not apply when authenticating over a network",
      "On a network, Trudy can insert, delete, replay, and modify messages",
      "This is a trick question, as authentication is the same in any case",
      "Over a network, two-factor authentication is not possible",
    ],
    1,
    "On a standalone machine the attacker is mostly guessing at the keyboard. On a network Trudy is an active attacker: she can insert, delete, replay, and modify messages. Protocols exist to deal with that. Two-factor authentication still works over a network, and the equal error rate is about biometrics, not about the network.",
  ),
  mc(
    "14",
    "Timestamp",
    "14. (3 points) What is the purpose of a timestamp in a security protocol?",
    [
      "Confidentiality",
      "Integrity",
      "Prevent a replay attack",
      "Make sure that the session key is secure",
    ],
    2,
    "A timestamp and a nonce both stop replay. The timestamp's advantage is fewer messages. It does not encrypt anything, and it does not by itself make the session key secret. A MAC or a signature is what checks integrity.",
  ),
  mc(
    "15",
    "Reflection",
    "15. (3 points) In a typical reflection attack, Trudy gets Bob to do something that Alice is supposed to do. When designing a protocol, how do we prevent such attacks?",
    [
      "Make sure that Alice and Bob do something different",
      "Require an integrity check",
      "Use an IV and a timestamp",
      "Use a nonce or a timestamp",
    ],
    0,
    "Reflection works when both sides perform the same operation, so Trudy can hand Bob his own challenge in a second session and replay his answer. The fix is that Alice and Bob must do different things, usually by putting the sender's name inside the encryption. A nonce or a timestamp stops replay, not this reflection. An integrity check on a message Bob himself produced still verifies.",
  ),
  mc(
    "16",
    "Fiat-Shamir soundness",
    "16. (3 points) Recall the Fiat-Shamir zero knowledge protocol. Suppose that someone claiming to know the secret S passes one iteration of the protocol. What is the probability that this user actually knows S?",
    ["1", "7/8", "3/4", "1/2"],
    3,
    "A cheater who does not know S can still pass one round with probability 1/2, by guessing the challenge bit e in advance. One success is therefore only a 1/2 argument that they know S. Two rounds would be 3/4 and three rounds 7/8, from $1 - 2^{-n}$. Those are the other choices. After n rounds a cheater survives with probability $2^{-n}$.",
  ),
  {
    id: "17a",
    deck,
    source,
    chapter: "Q17",
    topic: "Inference control",
    prompt:
      "17a. (part of 10 points) Methods used for inference control are inherently weak. Is it better to use such weak methods or to do nothing at all? Explain.",
    answer:
      "It is better to use them. They are little burden on the good guys, and they make Trudy's job harder. The official Test 2 solution uses that same reason for weak inference control and for weak covert-channel controls.",
    pattern: "Weak inference control: still use it. Low cost, harder for Trudy.",
  },
  {
    id: "17b",
    deck,
    source,
    chapter: "Q17",
    topic: "Weak cipher",
    prompt:
      "17b. (part of 10 points) Suppose that the only cryptosystem you have access to is known to be weak. Is it better to use this weak system to encrypt your data or to do nothing at all? Explain.",
    answer:
      "It is generally better not to encrypt with the weak cipher. Encryption marks the data as important, so it is more likely to be pulled out for a closer look, and the cipher was not actually protecting it.",
    pattern: "Weak cipher: do not use it. Ciphertext advertises that the data matters.",
  },
  {
    id: "18a",
    deck,
    source,
    chapter: "Q18",
    topic: "Split password",
    prompt:
      "18a. (part of 10 points) There are 128 choices for each character. A password longer than 14 characters is truncated to 14. A shorter password is padded with A until it is 14 characters. Split that into X0 (first 7 characters) and X1 (last 7). Store Y0 = h(X0) and Y1 = h(X1). What is the expected work for an exhaustive search to recover one specific password? Give the answer as 2^n.",
    answer:
      "$2^{49}$.\nEach character has $128 = 2^7$ choices, so one 7-character half has $(2^7)^7 = 2^{49}$ possibilities. The halves are attacked separately. Expected work is half of each space, added together:\n$(2^{49} + 2^{49}) / 2 = 2^{49}$.\nThis is the same shape as the official review's $(64^8 + 64^8) / 2$.",
    pattern: "Equal halves: expected work is the size of one half. Here 128^7 = 2^49.",
  },
  {
    id: "18b",
    deck,
    source,
    chapter: "Q18",
    topic: "10 vs 7 characters",
    prompt:
      "18b. (part of 10 points) Under this same 7-and-7 hashing scheme, why would a 10-character password likely be less secure than a 7-character password?",
    answer:
      "Attack X1 first. A 10-character password, padded with A to 14, has only 3 chosen characters in X1 and then AAAA. That half has $128^3 = 2^{21}$ possibilities, so it falls quickly, and those 3 characters help Trudy guess X0 (a word ending, a pattern).\nA 7-character password has X1 = AAAAAAA. Cracking that half tells her nothing about the password. She only has to search the real 7 characters, with no hint from the tail.",
    pattern: "The short padded tail cracks first and leaks hints about the head. A 7-character password has no such tail.",
  },
  {
    id: "19a",
    deck,
    source,
    chapter: "Q19",
    topic: "Symmetric protocol (a)",
    diagram: "mt2-19a",
    prompt:
      "19a. (part of 10 points) Three-message protocol. KAB is known only to Alice and Bob. K is the session key.\n1. Alice to Bob: Alice, E(K, RA, KAB)\n2. Bob to Alice: RA, RB\n3. Alice to Bob: E(RB, KAB)\n\nIs Alice securely authenticated? Is Bob securely authenticated? Is the session key K secure? For each \"no\", show a successful attack.",
    answer:
      "Alice: yes. Bob: yes. Session key K: yes.\nAlice is authenticated by message 3. Bob chose a fresh RB, and only someone who knows KAB can compute E(RB, KAB).\nBob is authenticated by message 2. RA was inside E(K, RA, KAB). Alice accepts only if the RA that comes back is the one she put there, so the sender of message 2 decrypted with KAB.\nK is encrypted together with RA under KAB. Trudy cannot split them. Bob never sends a ciphertext under KAB, so she cannot reflect a challenge back to him and get E(RB, KAB). An old message 3 fails because RB is new. Passing the three messages through unchanged does not give Trudy K.",
    pattern: "K and RA are one ciphertext. Bob returns RA. Alice returns E(RB, KAB). All three columns yes.",
  },
  {
    id: "19b",
    deck,
    source,
    chapter: "Q19",
    topic: "Symmetric protocol (b)",
    diagram: "mt2-19b",
    answerDiagram: "mt2-19b-attack",
    prompt:
      "19b. (part of 10 points) Same three-message skeleton. Message 2 is RA, RB and message 3 is E(RB, KAB).\n1. Alice to Bob: Alice, E(K, KAB), E(RA, KAB)\n2. Bob to Alice: RA, RB\n3. Alice to Bob: E(RB, KAB)\n\nIs Alice securely authenticated? Is Bob securely authenticated? Is the session key K secure? For each \"no\", show a successful attack.",
    answer:
      "Alice: yes. Bob: yes. Session key K: no.\nIf the two ciphertexts stay in order, message 3 still proves Alice knows KAB, and returning RA still proves Bob decrypted E(RA, KAB). The break is a replacement attack on K.\nTrudy intercepts message 1 and swaps the two ciphertexts:\nTrudy to Bob: Alice, E(RA, KAB), E(K, KAB)\nBob treats the first ciphertext as K and the second as RA, so the value he thinks is RA is actually K. He replies\nBob to Trudy: K, RB\nK is in the clear. Trudy still cannot compute E(RB, KAB), so Bob does not accept her as Alice, and Alice will not accept a reply that does not contain her RA. The session key is not secure anyway.",
    pattern: "Two separate encryptions can be swapped. Bob then returns K where he thinks he is returning RA.",
  },
  {
    id: "20a",
    deck,
    source,
    chapter: "Q20",
    topic: "Public-key protocol (a)",
    diagram: "mt2-20a",
    prompt:
      "20a. (part of 10 points) Two-message public-key protocol. Do not count an attack that is only a replay inside the clock skew. Message 2 is always {[T+1]Bob}Alice.\n1. Alice to Bob: {Alice, K, [T]Alice}Bob\n2. Bob to Alice: {[T+1]Bob}Alice\n\nIs Alice securely authenticated? Is Bob securely authenticated? Is the session key K secure? For each \"no\", show a successful attack.",
    answer:
      "Alice: yes. Bob: yes. Session key K: yes.\nBob decrypts message 1 with his private key, reads the name Alice, and checks [T]Alice with Alice's public key. Only Alice could sign the fresh T. The name is inside the encryption, so Trudy cannot point the signature at a different person without breaking Bob's encryption.\nAlice decrypts message 2 with her private key and checks [T+1]Bob. Only Bob could sign T+1, and it is tied to the T she just used. Replay of an old transcript outside the clock skew fails the timestamp check. Replay inside the skew is ignored, as the exam says.\nK is inside the encryption to Bob. Trudy cannot read it, and she cannot edit it. This is the same message 1 as the secure case on the Test 2 review. Encrypting message 2 to Alice does not weaken that: it only stops other people from reading Bob's signature.",
    pattern: "Sign T, encrypt the bundle to Bob, and answer with [T+1]Bob encrypted to Alice. All three columns yes.",
  },
  {
    id: "20b",
    deck,
    source,
    chapter: "Q20",
    topic: "Public-key protocol (b)",
    diagram: "mt2-20b",
    prompt:
      "20b. (part of 10 points) Same message 2, {[T+1]Bob}Alice. Ignore a pure replay inside the clock skew.\n1. Alice to Bob: Alice, {[K]Alice, T}Bob\n2. Bob to Alice: {[T+1]Bob}Alice\n\nIs Alice securely authenticated? Is Bob securely authenticated? Is the session key K secure? For each \"no\", show a successful attack.",
    answer:
      "Alice: yes. Bob: yes. Session key K: yes.\nBob sees the name Alice in the clear, decrypts with his private key, and applies Alice's public key to [K]Alice. That recovers K and shows Alice signed it. He checks that T is current. Trudy cannot produce [K]Alice.\nBob is authenticated the same way as in (a): Alice checks [T+1]Bob after decrypting message 2.\nK does not travel in the clear. The signature on K is inside the encryption to Bob, and message 2 does not send K back. The broken encrypt-and-sign attack needs the signature on the outside, as in [{T, K}Bob]Alice, so Trudy can strip it with Alice's public key and re-sign as herself. She cannot strip this ciphertext. She also cannot lift an old [K]Alice and pair it with a fresh T, because she never sees [K]Alice.\nThe name sits outside the encryption. That does not let Trudy impersonate Alice: if she puts Alice's name on her own signature, the check under Alice's public key fails.",
    pattern: "Signature on K is inside Bob's encryption, and message 2 does not return K. All three columns yes.",
  },
  {
    id: "21a",
    deck,
    source,
    chapter: "Q21",
    topic: "Fiat-Shamir check",
    diagram: "mt2-21",
    prompt:
      "21a. (part of 10 points) Fiat-Shamir. N = 77, v = 9. Bob accepts an iteration when y^2 = x * v^e mod N.\nAlice sends x = r^2 mod N, Bob sends e in {0, 1}, Alice sends y = r * S^e mod N.\nFirst iteration: x = 15, e = 1, y = 17. Does Bob accept? Show the work.",
    answer:
      "Yes. Check $17^2 \\equiv 15 \\cdot 9^1 \\pmod{77}$.\n$17^2 = 289$. $77 \\cdot 3 = 231$, and $289 - 231 = 58$, so $17^2 \\equiv 58 \\pmod{77}$.\n$15 \\cdot 9 = 135$. $135 - 77 = 58$, so $15 \\cdot 9 \\equiv 58 \\pmod{77}$.\nBoth sides are 58, so Bob accepts this iteration.",
    pattern: "Accept when both sides match. Here 17^2 and 15*9 are both 58 mod 77.",
  },
  {
    id: "21b",
    deck,
    source,
    chapter: "Q21",
    topic: "Recover S",
    diagram: "mt2-21",
    prompt:
      "21b. (part of 10 points) Same Fiat-Shamir parameters, N = 77 and v = 9. Second iteration: x = 15, e = 0, y = 13. The first iteration was x = 15, e = 1, y = 17. Find Alice's secret S. Hint: 13^{-1} mod 77 = 6.",
    answer:
      "The same x in both iterations means the same r. With e = 0, y = r, so r = 13.\nWith e = 1, y = r S mod N, so $13 S \\equiv 17 \\pmod{77}$.\n$S \\equiv 17 \\cdot 13^{-1} \\equiv 17 \\cdot 6 = 102 \\equiv 25 \\pmod{77}$.\nCheck against the public value: $S^2 = 625$ and $77 \\cdot 8 = 616$, so $625 - 616 = 9 = v$. The secret is consistent with v = 9.",
    pattern: "Same x means same r. From e = 0, r = 13. Then S = 6 * 17 = 25 mod 77.",
  },
  {
    id: "extra",
    deck,
    source,
    chapter: "Extra credit",
    topic: "Predictable challenge",
    diagram: "mt2-21",
    prompt:
      "Extra credit. (5 points) Fiat-Shamir again. Trudy does not know the secret S. She does know the public v and N. Suppose she knows beforehand that Bob will choose e = 1. What can she send for x in message 1 and y in message 3 so that this iteration passes?",
    answer:
      "Pick any r she likes. Send\n$x = r^2 \\cdot v^{-1} \\bmod N$\nand\n$y = r$.\nHere v = 9 and N = 77, and $v^{-1} \\equiv 60 \\pmod{77}$ because $9 \\cdot 60 = 540 = 7 \\cdot 77 + 1$. So she can send $x = 60 r^2 \\bmod 77$ and $y = r$.\nBob checks $y^2 = x \\cdot v$ when e = 1. The right side is $r^2 \\cdot v^{-1} \\cdot v = r^2$, which equals $y^2$. She never uses S.\nIf she had known e = 0 instead, the honest messages x = r^2 and y = r would already pass, again with no S.",
    pattern: "Known e = 1: cancel v in advance. x = r^2 * v^{-1} mod N, y = r.",
  },
];
