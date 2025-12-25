function gDB() {
    return Mi1().filter(({
        isCompletable: A,
        isEnabled: Q
    }) => A && Q).every(({
        isComplete: A
    }) => A)
}

