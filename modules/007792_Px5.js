function Px5() {
    let Q = zQ()?.outputStyle || "default";
    if (Q === "default") return [];
    return [{
        type: "output_style",
        style: Q
    }]
}

