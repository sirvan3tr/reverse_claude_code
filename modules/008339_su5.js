function su5(A) {
    let {
        originalCommand: Q,
        baseCommand: B
    } = A, G = /[|&;]/.test(Q);
    if (B === "echo" && !G) return {
        behavior: "passthrough",
        message: "echo command is safe and has no dangerous flags"
    };
    if (/\$'[^']*'/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 5
    }), {
        behavior: "ask",
        message: "Command contains ANSI-C quoting which can hide characters"
    };
    if (/\$"[^"]*"/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 6
    }), {
        behavior: "ask",
        message: "Command contains locale quoting which can hide characters"
    };
    if (/\$['"]{2}\s*-/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 9
    }), {
        behavior: "ask",
        message: "Command contains empty special quotes before dash (potential bypass)"
    };
    if (/(?:^|\s)(?:''|"")+\s*-/.test(Q)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 7
    }), {
        behavior: "ask",
        message: "Command contains empty quotes before dash (potential bypass)"
    };
    let Z = !1,
        Y = !1,
        J = !1;
    for (let X = 0; X < Q.length - 1; X++) {
        let I = Q[X],
            W = Q[X + 1];
        if (J) {
            J = !1;
            continue
        }
        if (I === "\\") {
            J = !0;
            continue
        }
        if (I === "'" && !Y) {
            Z = !Z;
            continue
        }
        if (I === '"' && !Z) {
            Y = !Y;
            continue
        }
        if (Z || Y) continue;
        if (I && W && /\s/.test(I) && /['"`]/.test(W)) {
            let K = W,
                V = X + 2,
                H = "";
            while (V < Q.length && Q[V] !== K) H += Q[V], V++;
            if (V < Q.length && Q[V] === K && H.startsWith("-")) return n("tengu_bash_security_check_triggered", {
                checkId: HJ.OBFUSCATED_FLAGS,
                subId: 4
            }), {
                behavior: "ask",
                message: "Command contains quoted characters in flag names"
            }
        }
        if (I && W && /\s/.test(I) && W === "-") {
            let K = X + 1,
                V = "";
            while (K < Q.length) {
                let H = Q[K];
                if (!H) break;
                if (/[\s=]/.test(H)) break;
                if (/['"`]/.test(H)) {
                    if (B === "cut" && V === "-d" && /['"`]/.test(H)) break;
                    if (K + 1 < Q.length) {
                        let D = Q[K + 1];
                        if (D && !/[a-zA-Z0-9_'"-]/.test(D)) break
                    }
                }
                V += H, K++
            }
            if (V.includes('"') || V.includes("'")) return n("tengu_bash_security_check_triggered", {
                checkId: HJ.OBFUSCATED_FLAGS,
                subId: 1
            }), {
                behavior: "ask",
                message: "Command contains quoted characters in flag names"
            }
        }
    }
    if (/\s['"`]-/.test(A.fullyUnquotedContent)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 2
    }), {
        behavior: "ask",
        message: "Command contains quoted characters in flag names"
    };
    if (/['"`]{2}-/.test(A.fullyUnquotedContent)) return n("tengu_bash_security_check_triggered", {
        checkId: HJ.OBFUSCATED_FLAGS,
        subId: 3
    }), {
        behavior: "ask",
        message: "Command contains quoted characters in flag names"
    };
    return {
        behavior: "passthrough",
        message: "No obfuscated flags detected"
    }
}

