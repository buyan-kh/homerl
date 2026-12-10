/** Terse quiz keys. The drill cards keep the long write-ups. */

export type ExamKey = {
  /** One or two sentences. */
  key: string;
  /** Original exam wording when the drill card paraphrased it. */
  prompt?: string;
};

export const EXAM_KEYS: Record<string, Record<string, ExamKey>> = {
  "cs166/midterm-1": {
    "1a": { key: "C. Detect unauthorized writing." },
    "1b": { key: "B. One-time pad. A stream cipher is a short key stretched into a keystream." },
    "1c": { key: "D. Codebook without an additive. The same block always encrypts the same way." },
    "1d": { key: "D. $C_i = E(P_i \\oplus C_{i-1}, K)$, with $C_{-1} = IV$." },
    "1e": { key: "A. A plaintext change propagates through CBC encryption into the final MAC block." },
    "1f": { key: "D. Encryption is $L_i = R_{i-1}$ and $R_i = L_{i-1} \\oplus F(R_{i-1}, K_i)$. C is decryption." },
    "1g": { key: "B. Factoring." },
    "1h": { key: "B. $d = 41$ is false. $\\phi(91) = 72$ and $5 \\cdot 29 \\equiv 1 \\pmod{72}$, so $d = 29$." },
    "1i": { key: "D. $(10, 15, 4, 18)$. The last step is $5 \\cdot 16 = 80 \\equiv 18 \\pmod{31}$." },
    "1j": { key: "A. A digital signature. A MAC or HMAC has no non-repudiation." },
    "1k": { key: "D. Check $\\{S\\}_{CA} = h(M)$." },
    "1l": { key: "D. Nothing. Anyone can send Alice's certificate." },
    "1m": { key: "B. $\\sqrt{10} \\cdot 2^{n/2}$. Collisions grow with the square of the number of hashes." },
    "1n": { key: "D. To stop Trudy from duplicating a signed transaction." },
    "1o": { key: "A. The work creates new coins, like mining gold." },
    "2a": {
      prompt:
        "2a. Give the formula or formulas used to compute a MAC.",
      key: "CBC residue: $C_0 = E(IV \\oplus P_0, K)$, $C_i = E(C_{i-1} \\oplus P_i, K)$, and the MAC is the last $C$.",
    },
    "2b": {
      prompt:
        "2b. Alice and Bob share K. Alice has plaintext blocks P0, P1, P2, P3, computes a MAC, and sends IV, P0, P1, P2, P3, MAC. Trudy changes P2 to X. Show that Bob detects the change.",
      key: "Bob's recomputed $C_2$ changes, so $C_3$ changes and no longer matches the MAC.",
    },
    "3a": {
      key: "Weak: given x, no other y with the same hash. Strong: no colliding pair at all.",
    },
    "3b": { key: "2N bits. A birthday attack on the hash is about $2^{n/2}$, so match an N-bit key with $n = 2N$." },
    "4": {
      key: "Each bidder posts h(name, bid, long random r), and opens only after every commitment is in.",
    },
    "5a": { key: "In the low-order bits of the RGB bytes." },
    "5b": { key: "Randomize those low-order bits. The picture looks the same and the hidden message is gone." },
    extra: { key: "$2^{n/2+1}$. Set both sets to $2^{n/2}$, since $m \\cdot M \\approx 2^n$." },
  },
  "cs166/midterm-2": {
    "1": { key: "C. Biometrics." },
    "2": { key: "B. Who are you?" },
    "3": { key: "A. Cost, and a password can be reset." },
    "4": { key: "C. Are you allowed to do that?" },
    "5": { key: "D. $N/p$. Salted, any password in a large file: dictionary size divided by the hit probability." },
    "6": { key: "D. Salting makes a forward search harder." },
    "7": { key: "B. The point where the insult rate equals the fraud rate." },
    "8": { key: "C. Columns. Rows are capabilities." },
    "9": { key: "D. Network layer." },
    "10": { key: "A. The handshake is stateful, so half-open SYNs fill the server's table." },
    "11": { key: "B. TCP and UDP." },
    "12": { key: "D. Moving off IPv4 is hard." },
    "13": { key: "B. Trudy can insert, delete, replay, and modify messages." },
    "14": { key: "C. Prevent a replay." },
    "15": { key: "A. Alice and Bob must do different things." },
    "16": { key: "D. $1/2$. A cheater who guesses e still passes one round half the time." },
    "17a": { key: "Use them. They are cheap and they make Trudy's job harder." },
    "17b": { key: "Do not use it. Weak ciphertext flags the data as important and barely protects it." },
    "18a": { key: "$2^{49}$. One half is $128^7 = 2^{49}$, and $(2^{49}+2^{49})/2 = 2^{49}$." },
    "18b": { key: "The last 7 of a 10-character password are only 3 real characters plus A's, so that half cracks and leaks the ending." },
    "19a": { key: "Alice yes, Bob yes, K yes. K and RA are one ciphertext, and message 3 is E(RB, KAB)." },
    "19b": { key: "Alice yes, Bob yes, K no. Swap the two ciphertexts and Bob returns K in the clear." },
    "20a": { key: "Alice yes, Bob yes, K yes. She signs T inside Bob's encryption, and he signs T+1." },
    "20b": { key: "Alice yes, Bob yes, K yes. [K]Alice is inside Bob's encryption, and message 2 does not return K." },
    "21a": { key: "Yes. $17^2 \\equiv 58$ and $15 \\cdot 9 \\equiv 58 \\pmod{77}$." },
    "21b": { key: "$S = 25$. From e = 0, r = 13, so $S \\equiv 17 \\cdot 6 \\equiv 25 \\pmod{77}$." },
    extra: { key: "Send $x = r^2 \\cdot v^{-1} \\bmod N$ and $y = r$. Here $v^{-1} \\equiv 60 \\pmod{77}$." },
  },
  "cs166/final-spr11": {
    "spr11-1a": { key: "Bob is authenticated, Alice is not. Only Bob can open {S}Bob, which is what message 4 requires." },
    "spr11-1b": { key: "Who is authenticated does not change, but K = h(S) lets Trudy replay an old session." },
    "spr11-2a": { key: "Alice rejects certificateT because it is not signed by a CA she trusts for Bob." },
    "spr11-2b": { key: "The browser offers to continue anyway, and if Alice does, the attack works." },
    "spr11-3a": { key: "Bob needs KAB before he can read Alice's name, so he identifies her by IP address." },
    "spr11-3b": { key: "No. Aggressive mode never promised to hide the names." },
    "spr11-4a": { key: "Her name is inside the TGT, and every TGT is under the same KDC key." },
    "spr11-4b": { key: "Alice carries the ticket so Bob can stay stateless." },
    "spr11-5a": { key: "The mobile is authenticated, because SRES = XRES. The base station is not." },
    "spr11-5b": { key: "The base station is not authenticated, and it decides whether the call is encrypted." },
    "spr11-6a": { key: "A canary sits in front of the return address, and a changed canary means do not return." },
    "spr11-6b": { key: "The /GS failure handler pointer was attacker-controlled, so the overflow still ran code." },
    "spr11-7a": { key: "It flags behavior that looks unusual next to a model of normal." },
    "spr11-7b": { key: "Anomaly detection can catch unknown malware. Signature detection is reliable on known malware." },
    "spr11-8a": { key: "BEFORE buf2 = 22222222, AFTER buf2 = 11122222. diff+3 writes three bytes into buf2." },
    "spr11-8b": { key: "Overwrite neighboring heap data, such as an authentication flag." },
    "spr11-9": { key: "Overflow the %s buffer and set the return address to 0x00401034, the success print." },
    "spr11-10": { key: "Patch test eax,eax (85 C0) to xor eax,eax (33 C0), so the jz to success is always taken." },
    "spr11-11a": { key: "The loop breaks at the first mismatch, so a longer correct prefix takes longer and leaks one character at a time." },
    "spr11-11b": { key: "XOR all 10 characters into one count and test count == 0 after the loop, with no break." },
  },
};
