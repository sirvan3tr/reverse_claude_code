async function _r5() {
    let A = r9(),
        Q = setTimeout(() => {
            A.abort()
        }, 1e4);
    try {
        let G = b1().respectGitignore ?? !0,
            Z = t1(),
            [Y, J] = await Promise.all([Rr5(A.signal, G), Mr5(Z)]),
            X = [...Y, ...J],
            W = [...U$0(X), ...X],
            K = [],
            V = await $r5();
        if (V) try {
            V.loadFromFileList(W)
        } catch (H) {
            k(`[FileIndex] Failed to load Rust index, using Fuse.js fallback: ${H instanceof Error?H.message:String(H)}`), t(H), K = W
        } else K = W;
        return {
            fileIndex: V,
            fileList: K
        }
    } catch (B) {
        return t(B instanceof Error ? B : Error(String(B))), {
            fileIndex: null,
            fileList: []
        }
    } finally {
        clearTimeout(Q)
    }
}

