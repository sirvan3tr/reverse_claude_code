async function v4A() {
    let A = l07();
    if (!A) return k(`[Claude in Chrome] Unsupported platform for extension detection: ${kQ()}`), !1;
    let Q = [];
    try {
        await ae2(A), Q = await g07(A, {
            withFileTypes: !0
        })
    } catch {
        return k(`[Claude in Chrome] Chrome base path does not exist: ${A}`), !1
    }
    let B = Q.filter((Z) => Z.isDirectory()).filter((Z) => Z.name === "Default" || Z.name.startsWith("Profile ")).map((Z) => Z.name);
    k(`[Claude in Chrome] Found Chrome profiles: ${B.join(", ")}`);
    let G = ["fcoeoabgfenejglbffodgkkbkcdhcgfn"];
    for (let Z of B)
        for (let Y of G) {
            let J = x$(A, Z, "Extensions", Y);
            try {
                return await ae2(J), k(`[Claude in Chrome] Extension ${Y} found in ${Z}`), !0
            } catch {}
        }
    return k("[Claude in Chrome] Extension not found in any profile"), !1
}

