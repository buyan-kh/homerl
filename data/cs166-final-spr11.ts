import type { Question } from "../lib/types";

export const CS166_FINAL_SPR11: Question[] = [
  {
    id: "spr11-1a",
    deck: "CS 166 Final Spring 2011",
    source: "Stamp, CS166-01 Final, Spring 2011, problem 1(a). Bob's authentication matches his official solution of this same SSL figure.",
    chapter: "Q1",
    prompt: "The SSL protocol below has session key K = h(S, RA, RB). S is the pre-master secret, chosen by Alice. msgs means all previous messages. CLNT and SRVR are constants.\n1. Alice to Bob: Can we talk?, cipher list, RA\n2. Bob to Alice: certificate, cipher, RB\n3. Alice to Bob: {S}Bob, E(h(msgs,CLNT,K),K)\n4. Bob to Alice: h(msgs,SRVR,K)\n5. Data protected with key K\n\nWho is authenticated and who is not? Justify.",
    promptImage: "/cs166/final/q1-ssl.png",
    promptImageAlt: "Spring 2011 final, problem 1: simplified SSL between Alice and Bob",
    answer: "Bob is authenticated. Alice is not.\nAlice never proves a private key. The only public-key operation on her side is encrypting S under Bob's public key, which anyone can do, so Bob has no evidence he is talking to Alice.\nBob is authenticated by message 4. Computing h(msgs, SRVR, K) requires S, because K = h(S, RA, RB). Alice generated S and sent it as {S}Bob. She checks the signature on the certificate, so she knows that only Bob can recover S. She knows S, RA, and RB herself, so she recomputes message 4 and accepts only if it matches.",
    pattern: "Alice only uses Bob's public key. Message 4 needs S, and only Bob can open {S}Bob.",
  },
  {
    id: "spr11-1b",
    deck: "CS 166 Final Spring 2011",
    source: "Stamp, CS166-01 Final, Spring 2011, problem 1(b).",
    chapter: "Q1",
    prompt: "Same SSL protocol, with K = h(S, RA, RB):\n1. Alice to Bob: Can we talk?, cipher list, RA\n2. Bob to Alice: certificate, cipher, RB\n3. Alice to Bob: {S}Bob, E(h(msgs,CLNT,K),K)\n4. Bob to Alice: h(msgs,SRVR,K)\n5. Data protected with key K\n\nSuppose the nonces RA and RB are removed and we define K = h(S). What effect, if any, does this have on the security of this protocol?",
    promptImage: "/cs166/final/q1-ssl.png",
    promptImageAlt: "Spring 2011 final, problem 1: simplified SSL between Alice and Bob",
    answer: "Who is authenticated does not change: Bob can still open {S}Bob and produce message 4, and Alice still proves nothing. The nonces were there for freshness.\nWithout them, K = h(S) and msgs contain nothing Bob chose for this run, so an old session replays. Trudy records a previous handshake and the data under that K. She sends the old messages again. Bob decrypts the old {S}Bob with his private key, gets the same S, computes the same K, and the hashes still check. He accepts the replayed data.\nWith RA and RB, Bob's fresh RB is inside K and inside msgs, so that old transcript does not match a new run.\nBob also no longer contributes to the key. Alice alone picks S, so she alone picks K, and a repeated S is a repeated key. The nonces make K fresh even when S is repeated.",
    pattern: "Authentication is unchanged. Dropping the nonces allows replay, and Alice alone chooses K.",
  },
];
