function Bs5(A) {
    if (A.includes("zsh") || A.includes("bash")) return "{ shopt -u extglob || setopt NO_EXTENDED_GLOB; } 2>/dev/null || true";
    return null
}

