function s63(A) {
    let Q = [];
    if (A.text) Q.push({
        text: `
${A.text}`,
        type: "text"
    });
    if (A.image) Q.push({
        type: "image",
        source: {
            data: A.image.image_data,
            media_type: A.image.media_type,
            type: "base64"
        }
    });
    return Q
}

