function F97(A) {
    let Q = new Date().toISOString().replace(/[:.]/g, "-"),
        B = K97("sha256").update(A).digest("hex").slice(0, 8);
    return `${Q}-${B}.txt`
}

