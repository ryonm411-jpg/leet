// Plan-before-code gate (Lesson 28). Learning record 0025: when the idea was known, code passed on run 1;
// when it wasn't, the learner coded a guess and used runs to search for the idea.
// So the editor stays hidden until the learner writes the plan in English AND runs it by hand on a small
// input whose answer is NOT shown on the page. The hand answer is checked, so the gate can't be passed with filler.
// mountPlan(n, { skill, prompts, input, expected })
//   needs #ex-N and an empty #plan-N; skill is the skill the hand check reports under (default "plan-before-code");
//   prompts are the questions the plan must answer; input is shown as code; expected is compared loosely.
// Mount BEFORE mountResults, so the results panel lists it.
function mountPlan(n, { prompts, input, expected, ask = "What answer does it give?", skill = "plan-before-code" }) {
  const ex = document.getElementById("ex-" + n);
  const box = document.getElementById("plan-" + n);
  box.classList.add("gate", "plan");
  box.dataset.skill = skill;
  box.innerHTML = `
    <p class="small"><strong>Plan first. The editor opens after this.</strong> Answer in plain English, no code.</p>
    ${prompts.map((p, i) => `<label class="plan-q"><span>${p}</span><textarea rows="2" data-i="${i}" spellcheck="false"></textarea></label>`).join("")}
    <p class="small plan-input">Now follow <em>your plan</em> by hand on <code></code>. ${ask}</p>
    <div class="recall-row"><input type="text" spellcheck="false" autocomplete="off" aria-label="Your hand answer"><button type="button">Check and open editor</button></div>
    <p class="gate-msg" aria-live="polite"></p>`;
  box.querySelector(".plan-input code").textContent = input;
  const areas = [...box.querySelectorAll("textarea")];
  const input_ = box.querySelector("input");
  const button = box.querySelector("button");
  const msg = box.querySelector(".gate-msg");
  // Loose compare: ignores spaces, quotes and brackets, and reads "->" as a comma, so "[3, 2, 1]", "3,2,1" and "3 -> 2 -> 1" match, and None matches null.
  const squash = (s) => String(s).replace(/->/g, ",").replace(/[\s'"\[\]()]/g, "").toLowerCase().replace(/none/g, "null");
  ex.hidden = true;

  button.addEventListener("click", () => {
    const short = areas.find((a) => a.value.trim().split(/\s+/).length < 4);
    if (short) {
      msg.textContent = "Each answer needs a real sentence, at least four words.";
      short.focus();
      return;
    }
    if (!input_.value.trim()) {
      msg.textContent = "Type the answer your plan gives by hand.";
      return;
    }
    const correct = squash(input_.value) === squash(JSON.stringify(expected)) || squash(input_.value) === squash(expected);
    msg.textContent = correct
      ? "Your plan gives the right answer. Now code exactly that plan."
      : `Your plan gave ${input_.value.trim()}, but the answer is ${expected}. Fix the plan (find the step where it goes wrong) before you code.`;
    const plan = areas.map((a, i) => `${i + 1}. ${a.value.trim().replace(/\s+/g, " ")}`).join(" / ");
    document.dispatchEvent(new CustomEvent("lesson:quiz", {
      detail: { quiz: box, correct, answer: `by hand ${input_.value.trim()}, answer ${expected}`, note: "plan: " + plan },
    }));
    ex.hidden = false;
    areas.forEach((a) => { a.readOnly = true; });
    input_.disabled = true;
    button.disabled = true;
  });
}
