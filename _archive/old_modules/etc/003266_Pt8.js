function Pt8(A) {
    let Q = {
            upArrow: A.name === "up",
            downArrow: A.name === "down",
            leftArrow: A.name === "left",
            rightArrow: A.name === "right",
            pageDown: A.name === "pagedown",
            pageUp: A.name === "pageup",
            home: A.name === "home",
            end: A.name === "end",
            return: A.name === "return",
            escape: A.name === "escape",
            fn: A.fn,
            ctrl: A.ctrl,
            shift: A.shift,
            tab: A.name === "tab",
            backspace: A.name === "backspace",
            delete: A.name === "delete",
            meta: A.meta || A.name === "escape" || A.option
        },
        B = A.ctrl ? A.name : A.sequence;
    if (B === void 0) B = "";
    if (A.name && SWB.includes(A.name)) B = "";
    if (B.startsWith("\x1B")) B = B.slice(1);
    if (B.length === 1 && typeof B[0] === "string" && B[0].toUpperCase() === B[0]) Q.shift = !0;
    return [Q, B]
}
