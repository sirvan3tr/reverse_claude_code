function Ze1() {
    return {
        name: Ge1,
        async sendRequest(A, Q) {
            if (HXA && typeof FormData < "u" && A.body instanceof FormData) A.formData = U$3(A.body), A.body = void 0;
            if (A.formData) {
                let B = A.headers.get("Content-Type");
                if (B && B.indexOf("application/x-www-form-urlencoded") !== -1) A.body = w$3(A.formData);
                else await q$3(A.formData, A);
                A.formData = void 0
            }
            return Q(A)
        }
    }
}

