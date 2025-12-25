async function Ru5(A, Q, B, G) {
    let Z = !1,
        Y = jA(),
        J = q4(A),
        X = Y.existsSync(J) ? WF(J) : "";
    async function I() {
        if (Z) return;
        Z = !0;
        try {
            await sF0(G, W)
        } catch (K) {
            t(K)
        }
        process.off("beforeExit", I), B.abortController.signal.removeEventListener("abort", I)
    }
    B.abortController.signal.addEventListener("abort", I), process.on("beforeExit", I);
    let W = jw(B.options.mcpClients);
    try {
        let {
            updatedFile: K
        } = VSA({
            filePath: J,
            fileContents: X,
            edits: Q
        });
        if (!W || W.type !== "connected") throw Error("IDE client not available");
        let V = J,
            H = W.config.ideRunningInWindows === !0;
        if (kQ() === "wsl" && H && process.env.WSL_DISTRO_NAME) V = new IWA(process.env.WSL_DISTRO_NAME).toIDEPath(J);
        let D = await Gm("openDiff", {
                old_file_path: V,
                new_file_path: V,
                new_file_contents: K,
                tab_name: G
            }, W),
            F = Array.isArray(D) ? D : [D];
        if (Tu5(F)) return I(), {
            oldContent: X,
            newContent: F[1].text
        };
        else if (_u5(F)) return I(), {
            oldContent: X,
            newContent: K
        };
        else if (ju5(F)) return I(), {
            oldContent: X,
            newContent: X
        };
        throw Error("Not accepted")
    } catch (K) {
        throw t(K), I(), K
    }
}
