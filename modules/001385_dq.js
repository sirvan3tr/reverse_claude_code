function dq(A) {
    if (typeof A === "number") A = A + "";
    if (!A || typeof A !== "string") A = "0";
    let Q = A.replace(/(^v|\+.*$)/g, "").split(/[-.]/);
    if (Q.length === 3) Q.push("~");
    return Q.map((B) => B.match(/^[0-9]+$/) ? B.padStart(5, " ") : B).join("-")
}

