async function zY7() {
    if (XD1) return [XD1];
    let A = kQ(),
        Q = [];
    if (A === "macos") Q.push("/System/Library/Fonts/Menlo.ttc", "/System/Library/Fonts/Monaco.dfont", "/Library/Fonts/Courier New.ttf");
    else if (A === "linux") Q.push("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", "/usr/share/fonts/TTF/DejaVuSansMono.ttf", "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf", "/usr/share/fonts/truetype/ubuntu/UbuntuMono-R.ttf");
    else if (A === "windows") Q.push("C:\\Windows\\Fonts\\consola.ttf", "C:\\Windows\\Fonts\\cour.ttf");
    for (let B of Q) try {
        if (GM0(B)) return XD1 = VW9(B), [XD1]
    } catch {}
    return []
}
