async function Us3(A) {
    if (!A) return A;
    let Q = Es3(),
        B = zs3();
    if (typeof A === "string") return Cs3(A, Q) + B;
    else {
        let G = await $s3(A, Q);
        return G.push({
            type: "text",
            text: B
        }), G
    }
}
