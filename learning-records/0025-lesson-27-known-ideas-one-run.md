# Lesson 27: a known idea takes one run, and an unknown idea takes the whole timer

Lesson 27 results were pasted on 2026-11-26. No solution or hint was opened. Both binary searches passed on run 1. Max Average took 7 runs and RPN took 5. Character Replacement (Medium) didn't pass in 25 minutes.

- **The one-template approach worked.** First Bad Version (cold) passed on run 1 in 7:55, after needing the hint in Lesson 24. Find Minimum in Rotated Sorted Array, a new NeetCode 150 Medium, passed on run 1 in 13:03. The user picked the test (`nums[mid] > last`) themselves and used record-and-keep-going. No mixed templates.
- **No leftover names.** There were zero NameErrors in five problems, after two in Lesson 26. The "was it assigned in this function?" step did its job.
- **The split is about the idea, not the typing.** Where the idea was clear before coding (binary search), the prediction matched and the code passed on run 1. Where it wasn't (Max Average, Character Replacement), the user started coding a guess anyway: hard-coding `4` from an example, comparing each letter with `s[0]`, nested `if`s. Then they used runs to search for the idea. Predictions in those cases were the plan's answer, not the code's.
- **The fixed-window gap from Lesson 9 is back.** There was no separate first window, and the running total was averaged on every step. The final version was right, but it was found by running.
- **The variable window's condition wasn't found.** "Shrink while window length − top count > k" never appeared. Minimum Size Subarray's sum condition didn't carry over to a count condition.
- **Pattern labels: 3 of 4.** Two pointers was picked for Rotated Minimum, but the code was binary search, the same label-vs-code split as before.
- **Concept misses:** a hidden `dict()` called after `dict = {}` (fourth miss on shadowing), `//` vs truncation toward zero, `max(count.values)` without `()`, and `s[first]` with a letter (index vs value).

**Implications:** the next coding lesson should make the user state the idea in English and check it on the example by hand *before* any code. A short "plan box" would hold the window rule, what is stored, when it shrinks, and the answer it gives on the example. Retry cold: Max Average (fixed window), and Character Replacement after the plan step, about 11-27 to 11-29. Then NeetCode's Permutation in String (567, a fixed window with counts). Window length is `right - left + 1`, and it slipped twice.

**Evidence:** Lesson 27 results panel, pasted 2026-11-26.
