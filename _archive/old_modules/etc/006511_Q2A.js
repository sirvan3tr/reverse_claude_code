var Q2A = U((z70) => {
    var aQ2 = Sw().fromCallback,
        xw = nD(),
        h15 = ["access", "appendFile", "chmod", "chown", "close", "copyFile", "fchmod", "fchown", "fdatasync", "fstat", "fsync", "ftruncate", "futimes", "lchmod", "lchown", "link", "lstat", "mkdir", "mkdtemp", "open", "opendir", "readdir", "readFile", "readlink", "realpath", "rename", "rm", "rmdir", "stat", "symlink", "truncate", "unlink", "utimes", "writeFile"].filter((A) => {
            return typeof xw[A] === "function"
        });
    Object.assign(z70, xw);
    h15.forEach((A) => {
        z70[A] = aQ2(xw[A])
    });
    z70.exists = function(A, Q) {
        if (typeof Q === "function") return xw.exists(A, Q);
        return new Promise((B) => {
            return xw.exists(A, B)
        })
    };
    z70.read = function(A, Q, B, G, Z, Y) {
        if (typeof Y === "function") return xw.read(A, Q, B, G, Z, Y);
        return new Promise((J, X) => {
            xw.read(A, Q, B, G, Z, (I, W, K) => {
                if (I) return X(I);
                J({
                    bytesRead: W,
                    buffer: K
                })
            })
        })
    };
    z70.write = function(A, Q, ...B) {
        if (typeof B[B.length - 1] === "function") return xw.write(A, Q, ...B);
        return new Promise((G, Z) => {
            xw.write(A, Q, ...B, (Y, J, X) => {
                if (Y) return Z(Y);
                G({
                    bytesWritten: J,
                    buffer: X
                })
            })
        })
    };
    if (typeof xw.writev === "function") z70.writev = function(A, Q, ...B) {
        if (typeof B[B.length - 1] === "function") return xw.writev(A, Q, ...B);
        return new Promise((G, Z) => {
            xw.writev(A, Q, ...B, (Y, J, X) => {
                if (Y) return Z(Y);
                G({
                    bytesWritten: J,
                    buffers: X
                })
            })
        })
    };
    if (typeof xw.realpath.native === "function") z70.realpath.native = aQ2(xw.realpath.native);
    else process.emitWarning("fs.realpath.native is not a function. Is fs being monkey-patched?", "Warning", "fs-extra-WARN0003")
});
