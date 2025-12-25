function Vl2(A) {
    let [Q, B] = Ys.useState("INSERT"), G = Ys.default.useRef(""), Z = Ys.default.useRef(null), Y = Ys.default.useRef(""), J = Ys.default.useRef(""), X = Ys.default.useRef(null), I = lW1({
        ...A,
        inputFilter: A.inputFilter
    }), W = (P, b) => {
        return P === b && (P === "d" || P === "c")
    }, K = (P, b) => {
        switch (P) {
            case "h":
                return b.left();
            case "l":
                return b.right();
            case "j":
                return b.downLogicalLine();
            case "k":
                return b.upLogicalLine();
            case "0":
                return b.startOfLogicalLine();
            case "^":
                return b.firstNonBlankInLogicalLine();
            case "$":
                return b.endOfLogicalLine();
            case "w":
                return b.nextWord();
            case "e":
                return b.endOfWord();
            case "b":
                return b.prevWord();
            case "W":
                return b.nextWORD();
            case "E":
                return b.endOfWORD();
            case "B":
                return b.prevWORD();
            case "gg":
                return b.startOfFirstLine();
            case "G":
                return b.startOfLastLine();
            default:
                return null
        }
    }, V = (P, b, S = 1) => {
        if (W(P, G.current)) return b.startOfLine();
        let u = b;
        for (let g = 0; g < S; g++) {
            if (!u) break;
            u = K(P, u)
        }
        return u
    }, H = (P, b, S, u = 1) => {
        let g = I.offset,
            s = P === "change";
        if (W(b, G.current)) {
            let v = S.startOfLogicalLine();
            if (S.text.indexOf(`
`) === -1) A.onChange(""), g = 0;
            else {
                let {
                    line: d
                } = S.getPosition();
                if (P === "delete") {
                    let e = S.text.split(`
`),
                        QA = Math.min(u, e.length - d);
                    e.splice(d, QA);
                    let TA = e.join(`
`);
                    A.onChange(TA), g = _8.fromText(TA, A.columns, d < e.length ? v.offset : Math.max(0, v.offset - 1)).offset
                } else if (P === "change") {
                    let e = S.text.split(`
`);
                    for (let QA = 0; QA < Math.min(u, e.length - d); QA++) e[d + QA] = "";
                    A.onChange(e.join(`
`)), g = v.offset
                } else g = v.offset
            }
            return {
                newOffset: g,
                switchToInsert: s
            }
        }
        let c = V(b, S, u);
        if (!c || S.equals(c)) return {
            newOffset: g,
            switchToInsert: s
        };
        if (P === "move") g = c.offset;
        else {
            let [v, d] = S.offset <= c.offset ? [S, c] : [c, S], e = d;
            if (b === "e" && S.offset <= c.offset) e = d.right();
            else if ((b === "w" || b === "W") && P === "change") e = L(S, b, u);
            let QA = v.modifyText(e, "");
            if (A.onChange(QA.text), P === "change") g = v.offset;
            else g = QA.offset
        }
        return {
            newOffset: g,
            switchToInsert: s
        }
    }, D = (P) => {
        if (P !== void 0) I.setOffset(P);
        B("INSERT"), A.onModeChange?.("INSERT")
    }, F = () => {
        B("NORMAL"), A.onModeChange?.("NORMAL")
    }, E = (P) => {
        Z.current = P
    }, z = (P, b) => {
        if (b === "below") {
            let u = P.endOfLogicalLine().insert(`
`);
            return A.onChange(u.text), u.offset
        } else {
            let S = P.startOfLogicalLine(),
                u = S.insert(`
`);
            return A.onChange(u.text), S.offset
        }
    }, $ = (P, b) => {
        let S = P.text[P.offset] ?? "";
        return b.test(S)
    }, L = (P, b, S) => {
        let g = b === "w" ? /\w/ : /\S/;
        if (!$(P, g)) return V(b, P, S) || P;
        let s = P;
        while ($(s, g) && !s.isAtEnd()) s = s.right();
        if (S > 1)
            for (let c = 1; c < S; c++) {
                while (!$(s, g) && !s.isAtEnd()) s = s.right();
                while ($(s, g) && !s.isAtEnd()) s = s.right()
            }
        return s
    }, N = (P, b, S, u, g = 1) => {
        let s = P.text,
            c = 0;
        if (S === "forward") {
            for (let v = P.offset + 1; v < s.length; v++)
                if (s[v] === b) {
                    if (c++, c === g) {
                        let d = u ? Math.max(P.offset, v - 1) : v;
                        return new _8(P.measuredText, d)
                    }
                }
        } else
            for (let v = P.offset - 1; v >= 0; v--)
                if (s[v] === b) {
                    if (c++, c === g) {
                        let d = u ? Math.min(P.offset, v + 1) : v;
                        return new _8(P.measuredText, d)
                    }
                } return null
    }, M = (P) => {
        let b = Z.current;
        if (!b) return;
        switch (b.type) {
            case "delete":
                if (b.motion)
                    if (b.motion.length === 2 && "fFtT".includes(b.motion[0])) {
                        let S = b.motion[0],
                            u = b.motion[1],
                            g = S === "f" || S === "t" ? "forward" : "backward",
                            s = S === "t" || S === "T",
                            c = N(P, u, g, s, b.count || 1);
                        if (c) {
                            let v = P.offset <= c.offset,
                                [d, e] = v ? [P, c] : [c, P],
                                QA = e,
                                TA = d;
                            if (s) QA = e.right();
                            else QA = e.right();
                            let wA = TA.modifyText(QA, "");
                            A.onChange(wA.text), I.setOffset(wA.offset)
                        }
                    } else {
                        let {
                            newOffset: S
                        } = H("delete", b.motion, P, b.count || 1);
                        I.setOffset(S)
                    } break;
            case "change":
                if (b.motion)
                    if (b.motion.length === 2 && "fFtT".includes(b.motion[0])) {
                        let S = b.motion[0],
                            u = b.motion[1],
                            g = S === "f" || S === "t" ? "forward" : "backward",
                            s = S === "t" || S === "T",
                            c = N(P, u, g, s, b.count || 1);
                        if (c) {
                            let v = P.offset <= c.offset,
                                [d, e] = v ? [P, c] : [c, P],
                                QA = e,
                                TA = d;
                            if (s) QA = e.right();
                            else QA = e.right();
                            let wA = TA.modifyText(QA, "");
                            A.onChange(wA.text), I.setOffset(TA.offset), D(TA.offset)
                        }
                    } else {
                        let {
                            newOffset: S
                        } = H("change", b.motion, P, b.count || 1);
                        I.setOffset(S), D(S)
                    } break;
            case "insert":
                if (b.insertedText) {
                    let S = P.insert(b.insertedText);
                    A.onChange(S.text), I.setOffset(S.offset)
                }
                break;
            case "x": {
                let S = b.count || 1,
                    u = P;
                for (let g = 0; g < S; g++)
                    if (!u.equals(u.del())) u = u.del();
                A.onChange(u.text), I.setOffset(u.offset);
                break
            }
            case "o": {
                let S = z(P, "below");
                D(S);
                break
            }
            case "O": {
                let S = z(P, "above");
                D(S);
                break
            }
            case "replace":
                break;
            case "r": {
                if (b.replacementChar) {
                    let S = b.count || 1,
                        u = P;
                    for (let g = 0; g < S; g++)
                        if (u = u.modifyText(u.right(), b.replacementChar), g < S - 1) u = _8.fromText(u.text, A.columns, u.offset + 1);
                    A.onChange(u.text), I.setOffset(P.offset)
                }
                break
            }
        }
    }, R = (P = !0) => {
        if (!J.current) return 1;
        let b = parseInt(J.current, 10);
        if (isNaN(b)) {
            if (P) J.current = "";
            return 1
        }
        let S = Math.min(b, Ls5);
        if (P) J.current = "";
        return S
    };
    return {
        ...I,
        onInput: (P, b) => {
            let S = _8.fromText(A.value, A.columns, I.offset);
            if (b.ctrl) {
                I.onInput(P, b);
                return
            }
            if (b.escape && Q === "INSERT") {
                if (Y.current) E({
                    type: "insert",
                    insertedText: Y.current
                }), Y.current = "";
                F();
                return
            }
            if (Q === "NORMAL" && X.current) {
                if (X.current === "change" && P === "c" || X.current === "delete" && P === "d") {
                    let d = X.current,
                        e = R(),
                        {
                            newOffset: QA
                        } = H(d, P, S, e);
                    if (I.setOffset(QA), E({
                            type: d,
                            motion: P,
                            count: e
                        }), X.current = null, G.current = "", d === "change") D(QA);
                    return
                }
                if (G.current && "fFtT".includes(G.current)) {
                    let d = G.current,
                        e = R(!1),
                        QA = d === "f" || d === "t" ? "forward" : "backward",
                        TA = d === "t" || d === "T",
                        wA = N(S, P, QA, TA, e || 1);
                    if (wA) {
                        let zA = X.current,
                            SA = S.offset <= wA.offset,
                            [_A, YA] = SA ? [S, wA] : [wA, S],
                            RA = YA,
                            EA = _A;
                        if (TA) RA = YA.right();
                        else RA = YA.right();
                        let xA = EA.modifyText(RA, "");
                        A.onChange(xA.text);
                        let DA = zA === "change" ? EA.offset : xA.offset;
                        if (I.setOffset(DA), E({
                                type: zA,
                                motion: d + P,
                                count: e || 1
                            }), zA === "change") D(DA)
                    }
                    X.current = null, G.current = "", J.current = "";
                    return
                }
                if ("fFtT".includes(P)) {
                    G.current = P;
                    return
                }
                if ("0123456789".includes(P)) {
                    J.current += P;
                    return
                }
                let s = X.current,
                    c = R(),
                    {
                        newOffset: v
                    } = H(s, P, S, c);
                if (I.setOffset(v), E({
                        type: s,
                        motion: P,
                        count: c
                    }), X.current = null, G.current = "", s === "change") D(v);
                return
            }
            let u = (s, c, v) => {
                    let {
                        newOffset: d
                    } = H(s, c, S, v || 1);
                    if (I.setOffset(d), s !== "move") E({
                        type: s,
                        motion: c,
                        count: v
                    });
                    if (s === "change") D(d);
                    G.current = ""
                },
                g = (s) => {
                    Y.current = "", D(s.offset)
                };
            if (Q === "NORMAL" && G.current) {
                let s = G.current;
                switch (s) {
                    case "d":
                        if (P === "d") {
                            let c = R();
                            u("delete", P, c), X.current = null;
                            return
                        }
                        return;
                    case "c":
                        if (P === "c") {
                            let c = R();
                            u("change", P, c), X.current = null;
                            return
                        }
                        return;
                    case "g":
                        if (P === "g") {
                            let c = R();
                            u("move", "gg", c);
                            return
                        }
                        break;
                    case "r": {
                        let c = R(),
                            v = S;
                        for (let d = 0; d < c; d++)
                            if (v = v.modifyText(v.right(), P), d < c - 1) v = _8.fromText(v.text, A.columns, v.offset + 1);
                        A.onChange(v.text), I.setOffset(S.offset), E({
                            type: "r",
                            replacementChar: P,
                            count: c
                        }), G.current = "";
                        return
                    }
                    case "f":
                    case "F":
                    case "t":
                    case "T": {
                        let c = R(),
                            e = N(S, P, s === "f" || s === "t" ? "forward" : "backward", s === "t" || s === "T", c);
                        if (e) I.setOffset(e.offset);
                        G.current = "";
                        return
                    }
                }
                G.current = ""
            }
            if (Q === "NORMAL") {
                if ("0123456789".includes(P)) {
                    if (P === "0" && J.current === "") {
                        let {
                            newOffset: s
                        } = H("move", "0", S);
                        I.setOffset(s);
                        return
                    }
                    J.current += P;
                    return
                }
                switch (P) {
                    case ".": {
                        M(S);
                        return
                    }
                    case "u": {
                        if (A.onUndo) A.onUndo();
                        return
                    }
                    case "i":
                        J.current = "", Y.current = "", D();
                        return;
                    case "I": {
                        J.current = "", g(S.startOfLogicalLine());
                        return
                    }
                    case "a": {
                        J.current = "", g(S.right());
                        return
                    }
                    case "A": {
                        J.current = "", g(S.endOfLogicalLine());
                        return
                    }
                    case "o": {
                        J.current = "";
                        let s = z(S, "below");
                        E({
                            type: "o"
                        }), Y.current = "", D(s);
                        return
                    }
                    case "O": {
                        J.current = "";
                        let s = z(S, "above");
                        E({
                            type: "O"
                        }), Y.current = "", D(s);
                        return
                    }
                    case "h":
                    case "l":
                    case "j":
                    case "k":
                    case "^":
                    case "$":
                    case "w":
                    case "e":
                    case "b":
                    case "W":
                    case "E":
                    case "B":
                    case "G": {
                        let s = R();
                        u("move", P, s);
                        return
                    }
                    case "g": {
                        G.current = "g";
                        return
                    }
                    case "r": {
                        G.current = "r";
                        return
                    }
                    case "f":
                    case "F":
                    case "t":
                    case "T": {
                        G.current = P;
                        return
                    }
                    case "x": {
                        let s = R(),
                            c = S;
                        for (let v = 0; v < s; v++)
                            if (!c.equals(c.del())) c = c.del();
                        A.onChange(c.text), I.setOffset(c.offset), E({
                            type: "x",
                            count: s
                        });
                        return
                    }
                    case "d":
                        G.current = "d", X.current = "delete";
                        return;
                    case "D": {
                        let s = R();
                        u("delete", "$", s);
                        return
                    }
                    case "c":
                        G.current = "c", X.current = "change";
                        return;
                    case "C": {
                        let s = R();
                        u("change", "$", s);
                        return
                    }
                    case "?": {
                        A.onChange("?");
                        return
                    }
                }
            }
            if (b.return) {
                I.onInput(P, b);
                return
            }
            if (Q === "INSERT") {
                if (b.backspace || b.delete) {
                    if (Y.current.length > 0) Y.current = Y.current.slice(0, -1)
                } else Y.current += P;
                I.onInput(P, b)
            }
        },
        mode: Q,
        setMode: B
    }
}
