function LG7({
    exitState: A,
    hasPendingActions: Q
}) {
    let B = [];
    if (A.pending) B.push(`Press ${A.keyName} again to go back`);
    else {
        if (B.push(`${G1.arrowUp}${G1.arrowDown}`), Q) B.push("Enter to apply changes");
        else B.push("Enter to select"), B.push("u update"), B.push("r remove");
        B.push(Q ? "Esc to cancel" : "Esc to go back")
    }
    return i1.createElement(T, {
        marginLeft: 3
    }, i1.createElement(C, {
        dimColor: !0,
        italic: !0
    }, i1.createElement(uB, null, B)))
}
