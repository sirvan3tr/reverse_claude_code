function R$0(A) {
    let Q = A.includes("zsh") ? ".zshrc" : A.includes("bash") ? ".bashrc" : ".profile";
    return M$0(mW1.homedir(), Q)
}

