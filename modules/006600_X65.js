function X65(A, Q) {
    Q.fileCount++;
    let B;
    if (Q.fileCount > Xo.MAX_FILE_COUNT) B = `Archive contains too many files: ${Q.fileCount} (max: ${Xo.MAX_FILE_COUNT})`;
    if (!J65(A.name)) B = `Unsafe file path detected: "${A.name}". Path traversal or absolute paths are not allowed.`;
    let G = A.originalSize || 0;
    if (G > Xo.MAX_FILE_SIZE) B = `File "${A.name}" is too large: ${Math.round(G/1024/1024)}MB (max: ${Math.round(Xo.MAX_FILE_SIZE/1024/1024)}MB)`;
    if (Q.totalUncompressedSize += G, Q.totalUncompressedSize > Xo.MAX_TOTAL_SIZE) B = `Archive total size is too large: ${Math.round(Q.totalUncompressedSize/1024/1024)}MB (max: ${Math.round(Xo.MAX_TOTAL_SIZE/1024/1024)}MB)`;
    let Z = Q.totalUncompressedSize / Q.compressedSize;
    if (Z > Xo.MAX_COMPRESSION_RATIO) B = `Suspicious compression ratio detected: ${Z.toFixed(1)}:1 (max: ${Xo.MAX_COMPRESSION_RATIO}:1). This may be a zip bomb.`;
    return B ? {
        isValid: !1,
        error: B
    } : {
        isValid: !0
    }
}
