function Ii2(A, Q, B) {
    return new Set(A.filter((Z) => iDA(Z) && Z.attachment.toolUseID === Q && Z.attachment.hookEvent === B).map((Z) => Z.attachment.hookName)).size
}

