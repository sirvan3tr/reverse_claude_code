class lZ {
    static isEmptyObj(A) {
        if (A) try {
            let Q = JSON.parse(A);
            return Object.keys(Q).length === 0
        } catch (Q) {}
        return !0
    }
    static startsWith(A, Q) {
        return A.indexOf(Q) === 0
    }
    static endsWith(A, Q) {
        return A.length >= Q.length && A.lastIndexOf(Q) === A.length - Q.length
    }
    static queryStringToObject(A) {
        let Q = {},
            B = A.split("&"),
            G = (Z) => decodeURIComponent(Z.replace(/\+/g, " "));
        return B.forEach((Z) => {
            if (Z.trim()) {
                let [Y, J] = Z.split(/=(.+)/g, 2);
                if (Y && J) Q[G(Y)] = G(J)
            }
        }), Q
    }
    static trimArrayEntries(A) {
        return A.map((Q) => Q.trim())
    }
    static removeEmptyStringsFromArray(A) {
        return A.filter((Q) => {
            return !!Q
        })
    }
    static jsonParseHelper(A) {
        try {
            return JSON.parse(A)
        } catch (Q) {
            return null
        }
    }
    static matchPattern(A, Q) {
        return new RegExp(A.replace(/\\/g, "\\\\").replace(/\*/g, "[^ ]*").replace(/\?/g, "\\?")).test(Q)
    }
}
