var jZ9 = O(() => {
    MDA();
    J77 = {
        description: "View release notes",
        isEnabled: () => !0,
        isHidden: !1,
        name: "release-notes",
        userFacingName() {
            return "release-notes"
        },
        type: "local",
        supportsNonInteractive: !0,
        async call() {
            let A = [];
            try {
                let B = new Promise((G, Z) => {
                    setTimeout(() => Z(Error("Timeout")), 500)
                });
                await Promise.race([cU0(), B]), A = lU0(R4A())
            } catch {}
            if (A.length > 0) return {
                type: "text",
                value: RZ9(A)
            };
            let Q = lU0();
            if (Q.length > 0) return {
                type: "text",
                value: RZ9(Q)
            };
            return {
                type: "text",
                value: `See the full changelog at: ${mr2}`
            }
        }
    }, _Z9 = J77
});
