var za1 = O(() => {
    xC();
    Rn1();
    NJA = class NJA {
        constructor(A, Q) {
            this.iterator = A, this.controller = Q
        }
        async * decoder() {
            let A = new An;
            for await (let Q of this.iterator) for (let B of A.decode(Q)) yield JSON.parse(B);
            for (let Q of A.flush()) yield JSON.parse(Q)
        } [Symbol.asyncIterator]() {
            return this.decoder()
        }
        static fromResponse(A, Q) {
            if (!A.body) {
                if (Q.abort(), typeof globalThis.navigator < "u" && globalThis.navigator.product === "ReactNative") throw new U2("The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api");
                throw new U2("Attempted to iterate over a response with no body")
            }
            return new NJA(dLA(A.body), Q)
        }
    }
});
