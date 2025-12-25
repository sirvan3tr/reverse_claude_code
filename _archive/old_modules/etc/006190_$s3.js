async function $s3(A, Q) {
    let B = [],
        G = 0;
    for (let Z of A)
        if (cA2(Z)) {
            let Y = Q - G;
            if (Y <= 0) break;
            if (Z.text.length <= Y) B.push(Z), G += Z.text.length;
            else {
                B.push({
                    type: "text",
                    text: Z.text.slice(0, Y)
                });
                break
            }
        } else if (lA2(Z)) {
        let Y = pA2 * 4;
        if (G + Y <= Q) B.push(Z), G += Y;
        else {
            let J = Q - G;
            if (J > 0) {
                let X = Math.floor(J * 0.75);
                try {
                    let I = await jDB(Z, X);
                    if (B.push(I), I.source.type === "base64") G += I.source.data.length;
                    else G += Y
                } catch {}
            }
        }
    } else B.push(Z);
    return B
}
