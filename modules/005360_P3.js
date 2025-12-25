function _P3(A, Q) {
    if (!A) return;
    if (typeof A === "string") return XQ0(A, Q);
    var B = Object.prototype.toString.call(A).slice(8, -1);
    if (B === "Object" && A.constructor) B = A.constructor.name;
    if (B === "Map" || B === "Set") return Array.from(A);
    if (B === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(B)) return XQ0(A, Q)
}

