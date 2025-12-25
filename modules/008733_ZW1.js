function ZW1({
    questions: A,
    currentQuestionIndex: Q,
    answers: B,
    hideSubmitTab: G = !1
}) {
    let {
        columns: Z
    } = KB(), Y = F_.useMemo(() => {
        let W = G ? "" : ` ${G1.tick} Submit `,
            K = 2,
            V = 2,
            H = R3("← ") + R3(" →") + R3(W),
            D = Z - H;
        if (D <= 0) return A.map((b, S) => {
            let u = b?.header || `Q${S+1}`;
            return S === Q ? u.slice(0, 3) : ""
        });
        let F = A.map((b, S) => b?.header || `Q${S+1}`);
        if (F.map((b) => 4 + R3(b)).reduce((b, S) => b + S, 0) <= D) return F;
        let $ = F[Q] || "",
            L = 4 + R3($),
            N = 6,
            M = Math.min(L, D / 2),
            R = D - M,
            j = A.length - 1,
            P = Math.max(N, Math.floor(R / Math.max(j, 1)));
        return F.map((b, S) => {
            if (S === Q) {
                let u = M - 2 - 2;
                if (R3(b) <= u) return b;
                let g = b;
                while (R3(g + "…") > u && g.length > 1) g = g.slice(0, -1);
                return g + "…"
            } else {
                let u = P - 2 - 2;
                if (R3(b) <= u) return b;
                let g = b;
                while (R3(g + "…") > u && g.length > 1) g = g.slice(0, -1);
                return g.length > 0 ? g + "…" : b[0] + "…"
            }
        })
    }, [A, Q, Z, G]), J = A.length === 1 && G;
    return F_.default.createElement(T, {
        flexDirection: "row",
        marginBottom: 1
    }, !J && F_.default.createElement(C, {
        color: Q === 0 ? "inactive" : void 0
    }, "←", " "), A.map((X, I) => {
        let W = I === Q,
            V = X?.question && !!B[X.question] ? G1.checkboxOn : G1.checkboxOff,
            H = Y[I] || X?.header || `Q${I+1}`;
        return F_.default.createElement(T, {
            key: X?.question || `question-${I}`
        }, W ? F_.default.createElement(C, {
            backgroundColor: "permission",
            color: "inverseText"
        }, " ", V, " ", H, " ") : F_.default.createElement(C, null, " ", V, " ", H, " "))
    }), !G && F_.default.createElement(T, {
        key: "submit"
    }, Q === A.length ? F_.default.createElement(C, {
        backgroundColor: "permission",
        color: "inverseText"
    }, " ", G1.tick, " Submit", " ") : F_.default.createElement(C, null, " ", G1.tick, " Submit ")), !J && F_.default.createElement(C, {
        color: Q === A.length ? "inactive" : void 0
    }, " ", "→"))
}
