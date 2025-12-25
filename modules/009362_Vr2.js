function Vr2(A) {
    let Q = A.displayMessage;
    if (Q.type === "grouped_tool_use") return Q.displayMessage;
    return Q
}

