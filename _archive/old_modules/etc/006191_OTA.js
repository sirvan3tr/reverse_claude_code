async function OTA(A) {
    if (!A) return !1;
    if (Z50(A) <= u81() * Fs3) return !1;
    try {
        let G = await J_A(typeof A === "string" ? [{
            role: "user",
            content: A
        }] : [{
            role: "user",
            content: A
        }], []);
        return !!(G && G > u81())
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), !1
    }
}
