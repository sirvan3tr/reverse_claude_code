function vY7() {
    let A = pG("tengu_effort_exp", "tengu_effort_level", "");
    if (!A) return "";
    let Q = yY7[A.toLowerCase()];
    if (Q === void 0) return "";
    return `
<reasoning_effort>${Q}</reasoning_effort>

You should vary the amount of reasoning you do depending on the given reasoning_effort. reasoning_effort varies between 0 and 100. For small values of reasoning_effort, please give an efficient answer to this question. This means prioritizing getting a quicker answer to the user rather than spending hours thinking or doing many unnecessary function calls. For large values of reasoning effort, please reason with maximum effort.`
}

