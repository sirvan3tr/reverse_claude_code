function er() {
    let A = process.env.ZDOTDIR || KW1();
    return {
        zsh: cC0(A, ".zshrc"),
        bash: cC0(KW1(), ".bashrc"),
        fish: cC0(KW1(), ".config/fish/config.fish")
    }
}

