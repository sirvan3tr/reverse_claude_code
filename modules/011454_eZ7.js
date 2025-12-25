async function eZ7(A, Q) {
    if (typeof Response === "function" && A instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === "function") try {
            return await WebAssembly.instantiateStreaming(A, Q)
        } catch (G) {
            if (A.headers.get("Content-Type") != "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", G);
            else throw G
        }
        let B = await A.arrayBuffer();
        return await WebAssembly.instantiate(B, Q)
    } else {
        let B = await WebAssembly.instantiate(A, Q);
        if (B instanceof WebAssembly.Instance) return {
            instance: B,
            module: A
        };
        else return B
    }
}

