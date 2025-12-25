function BKB(A) {
    if (A.length === 0) return null;
    let Q = A[0];
    if (Q === "c") return {
        type: "reset"
    };
    if (Q === "7") return {
        type: "cursor",
        action: {
            type: "save"
        }
    };
    if (Q === "8") return {
        type: "cursor",
        action: {
            type: "restore"
        }
    };
    if (Q === "D") return {
        type: "cursor",
        action: {
            type: "move",
            direction: "down",
            count: 1
        }
    };
    if (Q === "M") return {
        type: "cursor",
        action: {
            type: "move",
            direction: "up",
            count: 1
        }
    };
    if (Q === "E") return {
        type: "cursor",
        action: {
            type: "nextLine",
            count: 1
        }
    };
    if (Q === "H") return null;
    if ("()".includes(Q) && A.length >= 2) return null;
    return {
        type: "unknown",
        sequence: `\x1B${A}`
    }
}

