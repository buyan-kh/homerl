export type MasteryPattern = {
  id: string;
  title: string;
  cue: string;
  signals: string[];
  template: string;
  time: string;
  space: string;
  breaks: string;
};

export const MASTERY_PATTERNS: MasteryPattern[] = [
  {
    id: "arrays-hashing",
    title: "Arrays and hashing",
    cue: "How do you recognize an arrays and hashing problem?",
    signals: [
      "Need fast lookup, counts, or grouping by a key.",
      "The answer depends on whether a value has been seen.",
      "A nested loop would re-scan the same values.",
    ],
    template: `seen = {}
for i, x in enumerate(nums):
    need = target - x
    if need in seen:
        return [seen[need], i]
    seen[x] = i`,
    time: "O(n)",
    space: "O(n)",
    breaks: "Breaks when you need order statistics that a hash map does not keep, or when keys are not hashable.",
  },
  {
    id: "two-pointers",
    title: "Two pointers",
    cue: "How do you recognize a two pointers problem?",
    signals: [
      "The array is sorted, or you can sort it without losing the answer.",
      "You compare a pair, a palindrome, or a window from both ends.",
      "A brute-force pair scan is O(n²) and the input is linear.",
    ],
    template: `l, r = 0, len(nums) - 1
while l < r:
    s = nums[l] + nums[r]
    if s == target:
        return [l, r]
    if s < target:
        l += 1
    else:
        r -= 1`,
    time: "O(n) after a sort, or O(n log n) with the sort",
    space: "O(1) extra",
    breaks: "Breaks on unsorted data when sorting would destroy needed indices, unless you store original positions.",
  },
  {
    id: "sliding-window",
    title: "Sliding window",
    cue: "How do you recognize a sliding window problem?",
    signals: [
      "The answer is a contiguous subarray or substring.",
      "You grow a right edge and shrink a left edge.",
      "A constraint is 'longest', 'shortest', or 'at most k distinct'.",
    ],
    template: `left = 0
best = 0
count = {}
for right, ch in enumerate(s):
    count[ch] = count.get(ch, 0) + 1
    while len(count) > k:
        count[s[left]] -= 1
        if count[s[left]] == 0:
            del count[s[left]]
        left += 1
    best = max(best, right - left + 1)
return best`,
    time: "O(n)",
    space: "O(k) for the window state",
    breaks: "Breaks when the subarray is not contiguous, or when the window condition is not monotonic as the window grows.",
  },
  {
    id: "stack",
    title: "Stack",
    cue: "How do you recognize a stack problem?",
    signals: [
      "Need the nearest greater or smaller value.",
      "Brackets, nested structure, or undo the last unmatched item.",
      "Evaluate an expression in one left-to-right pass.",
    ],
    template: `stack = []  # indices, values stay decreasing
ans = [0] * len(temps)
for i, t in enumerate(temps):
    while stack and temps[stack[-1]] < t:
        j = stack.pop()
        ans[j] = i - j
    stack.append(i)
return ans`,
    time: "O(n) because each index is pushed and popped once",
    space: "O(n)",
    breaks: "Breaks when you need the nearest value in both directions at once without a second pass, or when order is not LIFO.",
  },
  {
    id: "binary-search",
    title: "Binary search",
    cue: "How do you recognize a binary search problem?",
    signals: [
      "The search space is sorted, or a yes/no check is monotonic.",
      "The prompt asks for a minimum feasible value, like 'smallest speed'.",
      "A linear scan is too slow for the constraints.",
    ],
    template: `lo, hi = 1, max(piles)
while lo < hi:
    mid = (lo + hi) // 2
    hours = sum((p + mid - 1) // mid for p in piles)
    if hours <= h:
        hi = mid
    else:
        lo = mid + 1
return lo`,
    time: "O(n log M) when each check scans n items over range M",
    space: "O(1)",
    breaks: "Breaks when the predicate is not monotonic, so a failed mid does not tell you which half to drop.",
  },
  {
    id: "linked-list",
    title: "Linked list",
    cue: "How do you recognize a linked list problem?",
    signals: [
      "The input is nodes with next pointers, not an array.",
      "You reverse, merge, or find a cycle or middle.",
      "You must rewire pointers in place.",
    ],
    template: `prev = None
cur = head
while cur:
    nxt = cur.next
    cur.next = prev
    prev = cur
    cur = nxt
return prev`,
    time: "O(n)",
    space: "O(1) for in-place rewiring",
    breaks: "Breaks if you drop the next pointer before saving it, or if a dummy head is needed and you mutate the original head.",
  },
  {
    id: "trees",
    title: "Trees",
    cue: "How do you recognize a trees problem?",
    signals: [
      "The input is a binary tree or BST.",
      "The answer is a depth, path, ancestor, or level order.",
      "A recursive definition on left and right children fits.",
    ],
    template: `def depth(node):
    if not node:
        return 0
    return 1 + max(depth(node.left), depth(node.right))
return depth(root)`,
    time: "O(n)",
    space: "O(h) for the recursion stack",
    breaks: "Breaks on a skewed tree if recursion depth exceeds the limit; switch to an explicit stack. BST order fails if the tree is not a BST.",
  },
  {
    id: "tries",
    title: "Tries",
    cue: "How do you recognize a tries problem?",
    signals: [
      "Many strings share prefixes.",
      "You insert, search, or match words with wildcards.",
      "A hash set of whole words cannot answer prefix queries.",
    ],
    template: `class Node:
    def __init__(self):
        self.kids = {}
        self.end = False

def insert(root, word):
    node = root
    for ch in word:
        node = node.kids.setdefault(ch, Node())
    node.end = True`,
    time: "O(L) per word of length L",
    space: "O(total characters stored)",
    breaks: "Breaks when the alphabet is huge and nodes waste space, or when you only need exact whole-word lookup.",
  },
  {
    id: "heap",
    title: "Heap / priority queue",
    cue: "How do you recognize a heap or priority queue problem?",
    signals: [
      "You repeatedly need the current min or max.",
      "Top k, k closest, or merge k sorted lists.",
      "A full sort is more work than you need.",
    ],
    template: `import heapq
heap = []
for x in nums:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
return heap[0]  # kth largest with a min-heap of size k`,
    time: "O(n log k)",
    space: "O(k)",
    breaks: "Breaks when you need ordered traversal of all items, or when the heap key is stale after an update you did not lazy-delete.",
  },
  {
    id: "backtracking",
    title: "Backtracking",
    cue: "How do you recognize a backtracking problem?",
    signals: [
      "Generate all subsets, permutations, or combinations.",
      "Place items under constraints, then undo the choice.",
      "The search tree is small enough to prune.",
    ],
    template: `def dfs(start, path):
    ans.append(path[:])
    for i in range(start, len(nums)):
        path.append(nums[i])
        dfs(i + 1, path)
        path.pop()
ans = []
dfs(0, [])
return ans`,
    time: "Exponential in n, often O(2^n) or O(n!)",
    space: "O(n) for the current path, plus the output",
    breaks: "Breaks when n is large and you needed DP or a greedy choice instead of enumerating.",
  },
  {
    id: "graphs",
    title: "Graphs BFS/DFS",
    cue: "How do you recognize a graphs BFS or DFS problem?",
    signals: [
      "Grid islands, connected components, or clone a graph.",
      "Shortest path in an unweighted graph is BFS.",
      "You mark visited so you do not loop.",
    ],
    template: `from collections import deque
q = deque([(sr, sc)])
seen = {(sr, sc)}
while q:
    r, c = q.popleft()
    for nr, nc in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
        if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen:
            seen.add((nr, nc))
            q.append((nr, nc))`,
    time: "O(V + E)",
    space: "O(V)",
    breaks: "Breaks for weighted shortest paths; use Dijkstra. DFS recursion can overflow on a large grid.",
  },
  {
    id: "advanced-graphs",
    title: "Advanced graphs",
    cue: "How do you recognize an advanced graphs problem?",
    signals: [
      "Prerequisites or a valid order: topological sort.",
      "Dynamic connectivity or redundant edges: union find.",
      "Weighted shortest path: Dijkstra or Bellman-Ford.",
    ],
    template: `from collections import defaultdict, deque
indeg = [0] * n
g = defaultdict(list)
for a, b in edges:
    g[b].append(a)
    indeg[a] += 1
q = deque(i for i in range(n) if indeg[i] == 0)
order = []
while q:
    u = q.popleft()
    order.append(u)
    for v in g[u]:
        indeg[v] -= 1
        if indeg[v] == 0:
            q.append(v)
return order if len(order) == n else []`,
    time: "O(V + E) for topo sort; union find is nearly O(1) per op",
    space: "O(V + E)",
    breaks: "Topo sort fails on a cycle. Dijkstra fails with negative edges. Union find does not give a path, only connectivity.",
  },
  {
    id: "dp-1d",
    title: "1-D DP",
    cue: "How do you recognize a 1-D DP problem?",
    signals: [
      "The answer for i depends on a few earlier answers.",
      "Count ways, min cost, or rob houses in a line.",
      "A recursion without memo repeats the same subproblem.",
    ],
    template: `if n <= 2:
    return n
a, b = 1, 2
for _ in range(3, n + 1):
    a, b = b, a + b
return b`,
    time: "O(n) or O(n * amount) depending on the state",
    space: "O(1) if you keep only the last few states, else O(n)",
    breaks: "Breaks when the state needs two indices, like two strings; that is 2-D DP.",
  },
  {
    id: "dp-2d",
    title: "2-D DP",
    cue: "How do you recognize a 2-D DP problem?",
    signals: [
      "Two sequences, a grid path, or a range [i, j].",
      "Edit distance, LCS, or unique paths.",
      "The recurrence uses dp[i-1][j], dp[i][j-1], or dp[i-1][j-1].",
    ],
    template: `dp = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if a[i-1] == b[j-1]:
            dp[i][j] = 1 + dp[i-1][j-1]
        else:
            dp[i][j] = max(dp[i-1][j], dp[i][j-1])
return dp[m][n]`,
    time: "O(m n)",
    space: "O(m n), or O(n) with a rolling row",
    breaks: "Breaks when a greedy choice is already optimal, or when the state needs a third dimension you dropped.",
  },
  {
    id: "greedy",
    title: "Greedy",
    cue: "How do you recognize a greedy problem?",
    signals: [
      "A local best choice never hurts a later choice.",
      "Jump game, gas station, or partition labels.",
      "You can prove the choice with an exchange argument.",
    ],
    template: `reach = 0
for i, jump in enumerate(nums):
    if i > reach:
        return False
    reach = max(reach, i + jump)
return True`,
    time: "O(n)",
    space: "O(1)",
    breaks: "Breaks when a locally best choice blocks a better global answer; then you need DP or search.",
  },
  {
    id: "intervals",
    title: "Intervals",
    cue: "How do you recognize an intervals problem?",
    signals: [
      "Input is ranges with start and end.",
      "Merge overlaps, insert a range, or count meeting rooms.",
      "Sorting by start or end makes the scan linear.",
    ],
    template: `intervals.sort()
merged = []
for start, end in intervals:
    if not merged or start > merged[-1][1]:
        merged.append([start, end])
    else:
        merged[-1][1] = max(merged[-1][1], end)
return merged`,
    time: "O(n log n) from the sort",
    space: "O(n) for the output",
    breaks: "Breaks if you sort by the wrong endpoint, or if touching intervals should stay separate and you used the wrong comparison.",
  },
  {
    id: "math-geometry",
    title: "Math and geometry",
    cue: "How do you recognize a math and geometry problem?",
    signals: [
      "Matrix rotate, spiral walk, or set zeros.",
      "Digits, overflow, or fast power.",
      "The trick is index math, not a new data structure.",
    ],
    template: `n = len(matrix)
for i in range(n):
    for j in range(i + 1, n):
        matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
for row in matrix:
    row.reverse()`,
    time: "O(n²) for an n by n matrix",
    space: "O(1) extra when done in place",
    breaks: "Breaks when you rotate the wrong way, or when integer overflow rules of the language differ from the problem.",
  },
  {
    id: "bit-manipulation",
    title: "Bit manipulation",
    cue: "How do you recognize a bit manipulation problem?",
    signals: [
      "XOR cancels pairs, or you count bits.",
      "The problem asks for O(1) extra space on integers.",
      "Missing number, single number, or reverse bits.",
    ],
    template: `ans = 0
for x in nums:
    ans ^= x
return ans`,
    time: "O(n)",
    space: "O(1)",
    breaks: "Breaks when values are not integers, or when Python's unbounded ints hide the 32-bit overflow the problem expects.",
  },
];

export const MASTERY_PATTERN_BY_ID: Record<string, MasteryPattern> = Object.fromEntries(
  MASTERY_PATTERNS.map((pattern) => [pattern.id, pattern]),
);
