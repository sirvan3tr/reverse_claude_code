function sQ3(A, Q) {
    switch (Q) {
        case "png":
            return A.png({
                compressionLevel: 9,
                palette: !0
            });
        case "jpeg":
        case "jpg":
            return A.jpeg({
                quality: 80
            });
        case "webp":
            return A.webp({
                quality: 80
            });
        default:
            return A
    }
}
