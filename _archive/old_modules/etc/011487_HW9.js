async function HW9(A, Q) {
    if (!DG()) return {
        success: !1,
        message: "Screenshot copying is not available in this build"
    };
    try {
        await EY7();
        let B = BM0(VY7(), "claude-code-screenshots");
        if (!GM0(B)) KY7(B, {
            recursive: !0
        });
        let G = Date.now(),
            Z = IW9(A, Q),
            Y = BM0(B, `screenshot-${G}.png`),
            J = await zY7(),
            W = new YW9(Z, {
                fitTo: {
                    mode: "zoom",
                    value: 4
                },
                font: {
                    fontBuffers: J,
                    defaultFontFamily: "Menlo",
                    monospaceFamily: "Menlo"
                }
            }).render().asPng();
        IY7(Y, W);
        let K = await CY7(Y);
        try {
            WY7(Y)
        } catch {}
        return K
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), {
            success: !1,
            message: `Failed to copy screenshot: ${B instanceof Error?B.message:"Unknown error"}`
        }
    }
}
