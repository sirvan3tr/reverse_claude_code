async function Fp2(A) {
    let {
        code: Q,
        stderr: B
    } = await g6("npm", ["uninstall", "-g", A], {
        cwd: jA().cwd()
    });
    if (Q === 0) return k(`Removed global npm installation of ${A}`), {
        success: !0
    };
    else if (B && !B.includes("npm ERR! code E404")) {
        if (B.includes("npm error code ENOTEMPTY")) {
            k(`Failed to uninstall global npm package ${A}: ${B}`, {
                level: "error"
            }), k("Attempting manual removal due to ENOTEMPTY error");
            let G = await Co5(A);
            if (G.success) return {
                success: !0,
                warning: G.warning
            };
            else if (G.error) return {
                success: !1,
                error: `Failed to remove global npm installation of ${A}: ${B}. Manual removal also failed: ${G.error}`
            }
        }
        return k(`Failed to uninstall global npm package ${A}: ${B}`, {
            level: "error"
        }), {
            success: !1,
            error: `Failed to remove global npm installation of ${A}: ${B}`
        }
    }
    return {
        success: !1
    }
}
