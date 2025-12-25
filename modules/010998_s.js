async function _s(A) {
    let Q = kQ(),
        G = {
            macos: ["pbcopy"],
            linux: ["xclip -selection clipboard", "wl-copy"],
            wsl: ["clip.exe"],
            windows: ["clip"],
            unknown: ["xclip -selection clipboard", "wl-copy"]
        } [Q];
    for (let Z of G) try {
        return await et(Z, {
            input: A,
            shell: !0,
            reject: !0
        }), !0
    } catch (Y) {
        t(Error(`Failed to execute clipboard command "${Z}": ${Y}`));
        continue
    }
    return t(Error(`Failed to copy to clipboard on ${Q}`)), !1
}

