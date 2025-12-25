function DqA(A) {
    let Q = [I1A(A.modified, {
        style: "short"
    }), `${A.messageCount} messages`, A.gitBranch || "-"];
    if (A.tag) Q.push(`#${A.tag}`);
    return Q.join(" · ")
}

