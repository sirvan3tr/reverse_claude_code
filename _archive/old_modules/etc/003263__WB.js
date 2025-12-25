function _WB(A = "") {
    let Q, B = {
        name: "",
        fn: !1,
        ctrl: !1,
        meta: !1,
        shift: !1,
        option: !1,
        sequence: A,
        raw: A,
        isPasted: !1
    };
    if (B.sequence = B.sequence || A || B.name, A === "\r") B.raw = void 0, B.name = "return";
    else if (A === `
`) B.name = "enter";
    else if (A === "\t") B.name = "tab";
    else if (A === "\b" || A === "\x1B\b") B.name = "backspace", B.meta = A.charAt(0) === "\x1B";
    else if (A === "" || A === "\x1B") B.name = "backspace", B.meta = A.charAt(0) === "\x1B";
    else if (A === "\x1B" || A === "\x1B\x1B") B.name = "escape", B.meta = A.length === 2;
    else if (A === " " || A === "\x1B ") B.name = "space", B.meta = A.length === 2;
    else if (A === "\x1F") B.name = "_", B.ctrl = !0;
    else if (A <= "\x1A" && A.length === 1) B.name = String.fromCharCode(A.charCodeAt(0) + 97 - 1), B.ctrl = !0;
    else if (A.length === 1 && A >= "0" && A <= "9") B.name = "number";
    else if (A.length === 1 && A >= "a" && A <= "z") B.name = A;
    else if (A.length === 1 && A >= "A" && A <= "Z") B.name = A.toLowerCase(), B.shift = !0;
    else if (Q = Mt8.exec(A)) B.meta = !0, B.shift = /^[A-Z]$/.test(Q[1]);
    else if (Q = Rt8.exec(A)) {
        let G = [...A];
        if (G[0] === "\x1B" && G[1] === "\x1B") B.option = !0;
        let Z = [Q[1], Q[2], Q[4], Q[6]].filter(Boolean).join(""),
            Y = (Q[3] || Q[5] || 1) - 1;
        B.ctrl = !!(Y & 4), B.meta = !!(Y & 10), B.shift = !!(Y & 1), B.code = Z, B.name = PWB[Z], B.shift = jt8(Z) || B.shift, B.ctrl = Tt8(Z) || B.ctrl
    }
    if (B.raw === "\x1Bb") B.meta = !0, B.name = "left";
    else if (B.raw === "\x1Bf") B.meta = !0, B.name = "right";
    switch (A) {
        case "\x1B[1~":
            return {
                name: "home", ctrl: !1, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            };
        case "\x1B[4~":
            return {
                name: "end", ctrl: !1, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            };
        case "\x1B[5~":
            return {
                name: "pageup", ctrl: !1, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            };
        case "\x1B[6~":
            return {
                name: "pagedown", ctrl: !1, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            };
        case "\x1B[1;5D":
            return {
                name: "left", ctrl: !0, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            };
        case "\x1B[1;5C":
            return {
                name: "right", ctrl: !0, meta: !1, shift: !1, option: !1, fn: !1, sequence: A, raw: A, isPasted: !1
            }
    }
    return B
}
