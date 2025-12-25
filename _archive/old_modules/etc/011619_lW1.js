function lW1({
    value: A,
    onChange: Q,
    onSubmit: B,
    onExit: G,
    onExitMessage: Z,
    onHistoryUp: Y,
    onHistoryDown: J,
    onHistoryReset: X,
    mask: I = "",
    multiline: W = !1,
    cursorChar: K,
    invert: V,
    columns: H,
    onImagePaste: D,
    disableCursorMovementForUpDownKeys: F = !1,
    externalOffset: E,
    onOffsetChange: z,
    inputFilter: $
}) {
    let L = E,
        N = z,
        M = _8.fromText(A, H, L),
        {
            addNotification: R,
            removeNotification: j
        } = l8(),
        P = _g((DA) => {
            Z?.(DA, "Ctrl-C")
        }, () => G?.(), () => {
            if (A) Q(""), N(0), X?.()
        }),
        b = _g((DA) => {
            if (!A || !DA) return;
            R({
                key: "escape-again-to-clear",
                text: "Esc to clear again",
                priority: "immediate",
                timeoutMs: 1000
            })
        }, () => {
            if (j("escape-again-to-clear"), A) {
                if (v9("double-escape"), A.trim() !== "") I0A(A);
                Q(""), N(0), X?.()
            }
        });

    function S() {
        if (A.trim() !== "") I0A(A), X?.();
        return _8.fromText("", H, 0)
    }
    let u = _g((DA) => {
        if (A !== "") return;
        Z?.(DA, "Ctrl-D")
    }, () => {
        if (A !== "") return;
        G?.()
    });

    function g() {
        if (M.text === "") return u(), M;
        return M.del()
    }

    function s() {
        if (!D) return;
        QA1().then((DA) => {
            if (DA) v9("image-paste"), D(DA.base64, DA.mediaType);
            else R({
                key: "no-image-in-clipboard",
                text: `No image found in clipboard. Use ${W0A.displayText} to paste images.`,
                priority: "immediate",
                timeoutMs: 1000
            })
        })
    }

    function c() {
        let {
            cursor: DA,
            killed: mA
        } = M.deleteToLineEnd();
        return ReA(mA, "append"), DA
    }

    function v() {
        let {
            cursor: DA,
            killed: mA
        } = M.deleteToLineStart();
        return ReA(mA, "prepend"), DA
    }

    function d() {
        let {
            cursor: DA,
            killed: mA
        } = M.deleteWordBefore();
        return ReA(mA, "prepend"), DA
    }

    function e() {
        let DA = iKB();
        if (DA.length > 0) {
            let mA = M.offset,
                AA = M.insert(DA);
            return nKB(mA, DA.length), AA
        }
        return M
    }

    function QA() {
        let DA = aKB();
        if (!DA) return M;
        let {
            text: mA,
            start: AA,
            length: WA
        } = DA, qA = M.text.slice(0, AA), $A = M.text.slice(AA + WA), KA = qA + mA + $A, CA = AA + mA.length;
        return oKB(mA.length), _8.fromText(KA, H, CA)
    }
    let TA = lW9([
            ["a", () => M.startOfLine()],
            ["b", () => M.left()],
            ["c", P],
            ["d", g],
            ["e", () => M.endOfLine()],
            ["f", () => M.right()],
            ["h", () => M.backspace()],
            ["k", c],
            ["l", () => S()],
            ["n", () => _A()],
            ["p", () => SA()],
            ["u", v],
            ["w", d],
            ["y", e]
        ]),
        wA = lW9([
            ["b", () => M.prevWord()],
            ["f", () => M.nextWord()],
            ["d", () => M.deleteWordAfter()],
            ["y", QA]
        ]);

    function zA(DA) {
        if (W && M.offset > 0 && M.text[M.offset - 1] === "\\") return sDB(), M.backspace().insert(`
`);
        if (DA.meta) return M.insert(`
`);
        B?.(A)
    }

    function SA() {
        if (F) return Y?.(), M;
        let DA = M.up();
        if (!DA.equals(M)) return DA;
        if (W) {
            let mA = M.upLogicalLine();
            if (!mA.equals(M)) return mA
        }
        return Y?.(), M
    }

    function _A() {
        if (F) return J?.(), M;
        let DA = M.down();
        if (!DA.equals(M)) return DA;
        if (W) {
            let mA = M.downLogicalLine();
            if (!mA.equals(M)) return mA
        }
        return J?.(), M
    }

    function YA(DA) {
        switch (!0) {
            case DA.escape:
                return () => {
                    return b(), M
                };
            case (DA.leftArrow && (DA.ctrl || DA.meta || DA.fn)):
                return () => M.prevWord();
            case (DA.rightArrow && (DA.ctrl || DA.meta || DA.fn)):
                return () => M.nextWord();
            case DA.backspace:
                return DA.meta ? d : () => M.backspace();
            case DA.delete:
                return DA.meta ? c : () => M.del();
            case DA.ctrl:
                return TA;
            case DA.home:
                return () => M.startOfLine();
            case DA.end:
                return () => M.endOfLine();
            case DA.pageDown:
                return () => M.endOfLine();
            case DA.pageUp:
                return () => M.startOfLine();
            case DA.meta:
                return wA;
            case DA.return:
                return () => zA(DA);
            case DA.tab:
                return () => M;
            case DA.upArrow:
                return SA;
            case DA.downArrow:
                return _A;
            case DA.leftArrow:
                return () => M.left();
            case DA.rightArrow:
                return () => M.right();
            default:
                return function(mA) {
                    switch (!0) {
                        case (mA === "\x1B[H" || mA === "\x1B[1~"):
                            return M.startOfLine();
                        case (mA === "\x1B[F" || mA === "\x1B[4~"):
                            return M.endOfLine();
                        default:
                            if (M.isAtStart() && JFB(mA)) return M.insert(wX(mA).replace(/\r/g, `
`)).left();
                            return M.insert(wX(mA).replace(/\r/g, `
`))
                    }
                }
        }
    }

    function RA(DA, mA) {
        if (DA.ctrl && (mA === "k" || mA === "u" || mA === "w")) return !0;
        if (DA.meta && (DA.backspace || DA.delete)) return !0;
        return !1
    }

    function EA(DA, mA) {
        return (DA.ctrl || DA.meta) && mA === "y"
    }

    function xA(DA, mA) {
        if (W0A.check(DA, mA) && D) {
            s(), _eA(), jeA();
            return
        }
        let AA = $ ? $(DA, mA) : DA;
        if (AA === "" && DA !== "") return;
        if (!mA.backspace && !mA.delete && DA.includes("")) {
            let qA = (DA.match(/\x7f/g) || []).length,
                $A = M;
            for (let KA = 0; KA < qA; KA++) $A = $A.backspace();
            if (!M.equals($A)) {
                if (M.text !== $A.text) Q($A.text);
                N($A.offset)
            }
            _eA(), jeA();
            return
        }
        if (!RA(mA, AA)) _eA();
        if (!EA(mA, AA)) jeA();
        let WA = YA(mA)(AA);
        if (WA) {
            if (!M.equals(WA)) {
                if (M.text !== WA.text) Q(WA.text);
                N(WA.offset)
            }
        }
    }
    return {
        onInput: xA,
        renderedValue: M.render(K, I, V),
        offset: L,
        setOffset: N
    }
}
