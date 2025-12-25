function vp1(A) {
    let B = Ko8()[A];
    if (!B) return null;
    let G = B.sample_rate;
    if (typeof G !== "number" || G < 0 || G > 1) return null;
    if (G >= 1) return null;
    if (G <= 0) return 0;
    return Math.random() < G ? G : 0
}
