function dR(A, Q, B = {
    encoding: "utf-8"
}) {
    let G = jA(),
        Z = A;
    if (G.existsSync(A)) try {
        let J = G.readlinkSync(A);
        Z = _D1(J) ? J : yK9(yM0(A), J), k(`Writing through symlink: ${A} -> ${Z}`)
    } catch (J) {
        Z = A
    }
    let Y = `${Z}.tmp.${process.pid}.${Date.now()}`;
    try {
        k(`Writing to temp file: ${Y}`);
        let J, X = G.existsSync(Z);
        if (X) J = G.statSync(Z).mode, k(`Preserving file permissions: ${J.toString(8)}`);
        else if (B.mode !== void 0) J = B.mode, k(`Setting permissions for new file: ${J.toString(8)}`);
        let I = {
            encoding: B.encoding,
            flush: !0
        };
        if (!X && B.mode !== void 0) I.mode = B.mode;
        if (G.writeFileSync(Y, Q, I), k(`Temp file written successfully, size: ${Q.length} bytes`), X && J !== void 0) qX7(Y, J), k("Applied original permissions to temp file");
        k(`Renaming ${Y} to ${Z}`), G.renameSync(Y, Z), k(`File ${Z} written atomically`)
    } catch (J) {
        k(`Failed to write file atomically: ${J}`), t(J), n("tengu_atomic_write_error", {});
        try {
            if (G.existsSync(Y)) k(`Cleaning up temp file: ${Y}`), G.unlinkSync(Y)
        } catch (X) {
            k(`Failed to clean up temp file: ${X}`)
        }
        k(`Falling back to non-atomic write for ${Z}`);
        try {
            let X = {
                encoding: B.encoding,
                flush: !0
            };
            if (!G.existsSync(Z) && B.mode !== void 0) X.mode = B.mode;
            G.writeFileSync(Z, Q, X), k(`File ${Z} written successfully with non-atomic fallback`)
        } catch (X) {
            throw k(`Non-atomic write also failed: ${X}`), X
        }
    }
}

