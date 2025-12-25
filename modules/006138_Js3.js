async function Js3(A) {
    try {
        let Q = await Is3(A);
        if (n("tengu_ext_installed", {}), !b1().diffTool) d0((G) => ({
            ...G,
            diffTool: "auto"
        }));
        return {
            installed: !0,
            error: null,
            installedVersion: Q,
            ideType: A
        }
    } catch (Q) {
        n("tengu_ext_install_error", {});
        let B = Q instanceof Error ? Q.message : String(Q);
        return t(Q), {
            installed: !1,
            error: B,
            installedVersion: null,
            ideType: A
        }
    }
}
