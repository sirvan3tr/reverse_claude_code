function eI1(A, Q) {
    return `<command-name>/${A.userFacingName()}</command-name>
            <command-message>${A.userFacingName()}</command-message>
            <command-args>${Q}</command-args>`
}

