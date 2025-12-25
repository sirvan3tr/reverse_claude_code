function Do5(A, Q) {
    let B = jA();
    if (Ob().startsWith("win32")) try {
        let X = Mb(A);
        if (!B.existsSync(X)) B.mkdirSync(X);
        if (B.existsSync(A)) {
            try {
                let W = B.statSync(A),
                    K = B.statSync(Q);
                if (W.size === K.size) return !1
            } catch {}
            let I = `${A}.old.${Date.now()}`;
            B.renameSync(A, I);
            try {
                B.copyFileSync(Q, A);
                try {
                    B.unlinkSync(I)
                } catch {}
            } catch (W) {
                try {
                    B.renameSync(I, A)
                } catch (K) {
                    let V = Error(`Failed to restore old executable: ${K}`, {
                        cause: W
                    });
                    throw t(V), V
                }
                throw W
            }
        } else {
            if (!B.existsSync(Q)) throw Error(`Source file does not exist: ${Q}`);
            B.copyFileSync(Q, A)
        }
        return !0
    } catch (X) {
        return t(Error(`Failed to copy executable from ${Q} to ${A}: ${X}`)), !1
    }
    let Y = Mb(A);
    if (!B.existsSync(Y)) try {
        B.mkdirSync(Y), k(`Created directory ${Y} for symlink`)
    } catch (X) {
        return t(Error(`Failed to create directory ${Y}: ${X}`)), !1
    }
    try {
        if (B.existsSync(A)) {
            try {
                let X = B.readlinkSync(A),
                    I = Rb(Mb(A), X),
                    W = Rb(Q);
                if (I === W) return !1
            } catch {}
            B.unlinkSync(A)
        }
    } catch (X) {
        t(Error(`Failed to check/remove existing symlink: ${X}`))
    }
    let J = `${A}.tmp.${process.pid}.${Date.now()}`;
    try {
        return B.symlinkSync(Q, J), B.renameSync(J, A), k(`Atomically updated symlink ${A} -> ${Q}`), !0
    } catch (X) {
        try {
            if (B.existsSync(J)) B.unlinkSync(J)
        } catch {}
        return t(Error(`Failed to create symlink from ${A} to ${Q}: ${X}`)), !1
    }
}
