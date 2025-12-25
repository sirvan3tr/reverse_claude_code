function yr3(A, Q, B) {
    if (!Q) throw Error("client_secret_basic authentication requires a client_secret");
    let G = btoa(`${A}:${Q}`);
    B.set("Authorization", `Basic ${G}`)
}

