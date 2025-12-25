async function jb(A = !1) {
    if (F0(process.env.DISABLE_INSTALLATION_CHECKS)) return [];
    let Q = await Bs(),
        B = b1();
    if (!(A || Q === "native" || B.installMethod === "native")) return [];
    let Z = jA(),
        Y = _b(),
        J = [],
        X = Mb(Y.executable),
        I = Rb(X),
        K = Ob().startsWith("win32");
    if (!Z.existsSync(X)) J.push({
        message: `installMethod is native, but directory ${X} does not exist`,
        userActionRequired: !0,
        type: "error"
    });
    if (!Z.existsSync(Y.executable)) J.push({
        message: `installMethod is native, but claude command not found at ${Y.executable}`,
        userActionRequired: !0,
        type: "error"
    });
    else if (!K) try {
        let H = Z.readlinkSync(Y.executable),
            D = Rb(Mb(Y.executable), H);
        if (!Z.existsSync(D)) J.push({
            message: `Claude symlink points to non-existent file: ${H}`,
            userActionRequired: !0,
            type: "error"
        });
        else if (!YDA(D)) J.push({
            message: `Claude symlink points to invalid binary: ${H}`,
            userActionRequired: !0,
            type: "error"
        })
    } catch {
        if (!YDA(Y.executable)) J.push({
            message: `${Y.executable} exists but is not a valid Claude binary`,
            userActionRequired: !0,
            type: "error"
        })
    } else if (!YDA(Y.executable)) J.push({
        message: `${Y.executable} exists but is not a valid Claude binary`,
        userActionRequired: !0,
        type: "error"
    });
    if (!(process.env.PATH || "").split(ta5).some((H) => {
            try {
                let D = Rb(H);
                if (K) return D.toLowerCase() === I.toLowerCase();
                return D === I
            } catch {
                return !1
            }
        }))
        if (K) {
            let H = X.replace(/\//g, "\\");
            J.push({
                message: `Native installation exists but ${H} is not in your PATH. Add it by opening: System Properties → Environment Variables → Edit User PATH → New → Add the path above. Then restart your terminal.`,
                userActionRequired: !0,
                type: "path"
            })
        } else {
            let H = kZA(),
                F = er()[H],
                E = F ? F.replace(Ep2(), "~") : "your shell config file";
            J.push({
                message: `Native installation exists but ~/.local/bin is not in your PATH. Run:

echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${E} && source ${E}`,
                userActionRequired: !0,
                type: "path"
            })
        } return J
}
