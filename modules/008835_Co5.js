async function Co5(A) {
    try {
        let Q = await g6("npm", ["config", "get", "prefix"]);
        if (Q.code !== 0 || !Q.stdout) return {
            success: !1,
            error: "Failed to get npm global prefix"
        };
        let B = Q.stdout.trim(),
            G = jA(),
            Z = !1;
        if (Ob() === "windows") {
            let Y = _W(B, "claude.cmd"),
                J = _W(B, "claude.ps1"),
                X = _W(B, "claude");
            if (G.existsSync(Y)) G.unlinkSync(Y), k(`Manually removed bin script: ${Y}`), Z = !0;
            if (G.existsSync(J)) G.unlinkSync(J), k(`Manually removed PowerShell script: ${J}`), Z = !0;
            if (G.existsSync(X)) G.unlinkSync(X), k(`Manually removed bin executable: ${X}`), Z = !0
        } else {
            let Y = _W(B, "bin", "claude");
            if (G.existsSync(Y)) G.unlinkSync(Y), k(`Manually removed bin symlink: ${Y}`), Z = !0
        }
        if (Z) {
            k(`Successfully removed ${A} manually`);
            let Y = Ob() === "windows" ? _W(B, "node_modules", A) : _W(B, "lib", "node_modules", A);
            return {
                success: !0,
                warning: `${A} executables removed, but node_modules directory was left intact for safety. You may manually delete it later at: ${Y}`
            }
        } else return {
            success: !1
        }
    } catch (Q) {
        return k(`Manual removal failed: ${Q}`, {
            level: "error"
        }), {
            success: !1,
            error: `Manual removal failed: ${Q}`
        }
    }
}
