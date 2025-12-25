function q77(A) {
    let B = (A.messages.length <= E77 ? A.messages : [...A.messages.slice(0, dZ9), ...A.messages.slice(-dZ9)]).map(w77).filter(Boolean).join(" "),
        Z = `${[A.customTitle,A.summary,A.firstPrompt,A.gitBranch,A.tag].filter(Boolean).join(" ")} ${B}`.trim();
    return Z.length > pZ9 ? Z.slice(0, pZ9) : Z
}

