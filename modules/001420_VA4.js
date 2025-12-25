function VA4(A) {
    if (!uU1[A]) uU1[A] = new RegExp(A.replace(/([^\\])\//g, "$1\\/"));
    return uU1[A]
}

