function Ma5(A, Q) {
    return [`<command-message>${A}</command-message>`, `<command-name>/${A}</command-name>`, Q ? `<command-args>${Q}</command-args>` : null].filter(Boolean).join(`
`)
}

