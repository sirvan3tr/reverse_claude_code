function $$0() {
    if (!DDA) DDA = _r5().then((A) => {
        return svA = A.fileIndex, tvA = A.fileList, Pc2 = Date.now(), DDA = null, A
    }).catch((A) => {
        return k(`[FileIndex] Cache refresh failed: ${A instanceof Error?A.message:String(A)}`), t(A), DDA = null, {
            fileIndex: null,
            fileList: []
        }
    })
}
