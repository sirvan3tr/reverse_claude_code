function vQ7(A, Q, B) {
    let G = A[0] === "Y" ? "years" : "days of the month";
    return `Use \`${A.toLowerCase()}\` instead of \`${A}\` (in \`${Q}\`) for formatting ${G} to the input \`${B}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`
}
