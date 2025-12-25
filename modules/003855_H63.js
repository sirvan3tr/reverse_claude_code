async function* H63(A, Q) {
    if (!A.body) {
        if (Q.abort(), typeof globalThis.navigator < "u" && globalThis.navigator.product === "ReactNative") throw new U2("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api");
        throw new U2("Attempted to iterate over a response with no body")
    }
    let B = new jzB,
        G = new An,
        Z = dLA(A.body);
    for await (let Y of D63(Z)) for (let J of G.decode(Y)) {
        let X = B.decode(J);
        if (X) yield X
    }
    for (let Y of G.flush()) {
        let J = B.decode(Y);
        if (J) yield J
    }
}
