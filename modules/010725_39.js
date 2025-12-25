function _39({
    categories: A,
    stats: Q,
    onSelect: B
}) {
    let [G, Z] = ib.useState(0);
    return x1((Y, J) => {
        if (J.upArrow || Y === "k") Z((X) => X > 0 ? X - 1 : A.length - 1);
        else if (J.downArrow || Y === "j") Z((X) => X < A.length - 1 ? X + 1 : 0);
        else if (J.return) {
            let X = A[G];
            if (X) B(X.id)
        } else if (Y >= "1" && Y <= "9") {
            let X = parseInt(Y, 10) - 1;
            if (X < A.length) {
                Z(X);
                let I = A[X];
                if (I) B(I.id)
            }
        }
    }), ib.default.createElement(T, {
        flexDirection: "column"
    }, A.map((Y, J) => {
        let X = J === G,
            I = Q?.[Y.id],
            W = I?.explored ?? 0,
            K = I?.total ?? 0,
            V, H;
        if (W === 0) V = G1.circle, H = "inactive";
        else if (W === K) V = G1.tick, H = "success";
        else V = G1.circleFilled, H = "warning";
        let D = X ? "suggestion" : void 0;
        return ib.default.createElement(T, {
            key: Y.id,
            gap: 1
        }, ib.default.createElement(C, {
            color: D
        }, X ? G1.pointer : " "), ib.default.createElement(C, {
            color: H
        }, V), ib.default.createElement(T, {
            width: 24
        }, ib.default.createElement(C, {
            color: D,
            bold: X
        }, Y.name)), ib.default.createElement(C, {
            dimColor: !0
        }, "[", W, "/", K, " ", W === K ? "completed" : W === 0 ? "unexplored" : "explored", "]"))
    }))
}
