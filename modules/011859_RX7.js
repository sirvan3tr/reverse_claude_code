function RX7(A, Q) {
    if (typeof A === "object" && A && "code" in A && A.code === "ENOENT") k(`Broken symlink or missing file encountered for settings.json at path: ${Q}`);
    else t(A instanceof Error ? A : Error(String(A)))
}

