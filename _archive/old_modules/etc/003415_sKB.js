function sKB(A) {
    let Q = null,
        B = [];
    async function G() {
        if (!Q) Q = (async () => {
            if (!TeA) throw Error("Native image processor module not available");
            let {
                processImage: Y
            } = TeA, J = await Y(A);
            for (let X of B) X(J);
            return J
        })();
        return Q
    }
    let Z = {
        async metadata() {
            return (await G()).metadata()
        },
        resize(Y, J, X) {
            return B.push((I) => {
                I.resize(Y, J, X)
            }), Z
        },
        jpeg(Y) {
            return B.push((J) => {
                J.jpeg(Y?.quality)
            }), Z
        },
        png(Y) {
            return B.push((J) => {
                J.png(Y)
            }), Z
        },
        webp(Y) {
            return B.push((J) => {
                J.webp(Y?.quality)
            }), Z
        },
        async toBuffer() {
            return (await G()).toBuffer()
        }
    };
    return Z
}
