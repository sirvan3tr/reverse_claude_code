function h_0(A) {
    let Q = {};
    if (A)
        for (let B of A) {
            let [G, ...Z] = B.split("=");
            if (!G || Z.length === 0) throw Error(`Invalid environment variable format: ${B}, environment variables should be added as: -e KEY1=value1 -e KEY2=value2`);
            Q[G] = Z.join("=")
        }
    return Q
}

