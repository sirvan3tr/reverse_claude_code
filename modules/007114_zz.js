var zz = O(() => {
    e2();
    o0();
    HQ();
    lY();
    F8();
    N0();
    YJ0();
    qX();
    NY();
    FQ();
    AB();
    fY2 = l(cTA(), 1);
    xV = W0((A = !1) => {
        let Q = [],
            B = new Set,
            G = dG(),
            Z = A || G.hasClaudeMdExternalIncludesApproved || !1,
            Y = h2A("Managed");
        Q.push(...bk(Y, "Managed", B, Z));
        let J = WJ0();
        if (Q.push(...pKA({
                rulesDir: J,
                type: "Managed",
                processedPaths: B,
                includeExternal: Z,
                conditionalRule: !1
            })), UV("userSettings")) {
            let W = h2A("User");
            Q.push(...bk(W, "User", B, !0));
            let K = KJ0();
            Q.push(...pKA({
                rulesDir: K,
                type: "User",
                processedPaths: B,
                includeExternal: !0,
                conditionalRule: !1
            }))
        }
        let X = [],
            I = nQ();
        while (I !== UI5(I).root) X.push(I), I = QG1(I);
        for (let W of X.reverse()) {
            if (UV("projectSettings")) {
                let K = fk(W, "CLAUDE.md");
                Q.push(...bk(K, "Project", B, Z));
                let V = fk(W, ".claude", "CLAUDE.md");
                Q.push(...bk(V, "Project", B, Z));
                let H = fk(W, ".claude", "rules");
                Q.push(...pKA({
                    rulesDir: H,
                    type: "Project",
                    processedPaths: B,
                    includeExternal: Z,
                    conditionalRule: !1
                }))
            }
            if (UV("localSettings")) {
                let K = fk(W, "CLAUDE.local.md");
                Q.push(...bk(K, "Local", B, Z))
            }
        }
        return Q
    })
});

