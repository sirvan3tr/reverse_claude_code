function ydB(A) {
    let Q = [];
    for (let B of A)
        if (typeof B === "number") Q.push(`[${B}]`);
        else if (typeof B === "symbol") Q.push(`[${JSON.stringify(String(B))}]`);
    else if (/[^\w$]/.test(B)) Q.push(`[${JSON.stringify(B)}]`);
    else {
        if (Q.length) Q.push(".");
        Q.push(B)
    }
    return Q.join("")
}

