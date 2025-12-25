var cXQ = O(() => {
    ({
        env: ZI
    } = RO1);
    if (gO("no-color") || gO("no-colors") || gO("color=false") || gO("color=never")) QcA = 0;
    else if (gO("color") || gO("colors") || gO("color=true") || gO("color=always")) QcA = 1;
    wS4 = {
        stdout: dXQ({
            isTTY: mXQ.isatty(1)
        }),
        stderr: dXQ({
            isTTY: mXQ.isatty(2)
        })
    }, pXQ = wS4
});

