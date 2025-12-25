function a63(A) {
    if (typeof A["image/png"] === "string") return {
        image_data: A["image/png"].replace(/\s/g, ""),
        media_type: "image/png"
    };
    if (typeof A["image/jpeg"] === "string") return {
        image_data: A["image/jpeg"].replace(/\s/g, ""),
        media_type: "image/jpeg"
    };
    return
}

