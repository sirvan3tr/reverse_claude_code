async function k71(A, Q) {
    await new Promise((B, G) => {
        let Z = setTimeout(B, A);
        if (Q) {
            let Y = () => {
                clearTimeout(Z), G(new LX)
            };
            if (Q.aborted) {
                Y();
                return
            }
            Q.addEventListener("abort", Y, {
                once: !0
            }), setTimeout(() => {
                Q?.removeEventListener("abort", Y)
            }, A)
        }
    })
}
