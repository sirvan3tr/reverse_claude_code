async function hA2(A, Q, B, G) {
    OA2().then(A);
    let Z = b1().autoInstallIdeExtension ?? !0;
    if (process.env.CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL !== "true" && Z) {
        let Y = Q ?? XWA();
        if (Y) {
            if (v81(Y)) MA2(Y).then(async (J) => {
                Js3(Y).catch((X) => {
                    return {
                        installed: !1,
                        error: X.message || "Installation failed",
                        installedVersion: null,
                        ideType: Y
                    }
                }).then((X) => {
                    if (G(X), X?.installed) OA2().then(A);
                    if (!J && X?.installed === !0 && !P81()) B()
                })
            });
            else if (XP(Y) && !P81()) MA2(Y).then(async (J) => {
                if (J) B()
            })
        }
    }
}
