var _jB = U((RjB) => {
    Object.defineProperty(RjB, "__esModule", {
        value: !0
    });
    RjB.validate = VF3;

    function VF3(A) {
        let Q = [{
            invalid: "uri",
            expected: "url"
        }, {
            invalid: "json",
            expected: "data"
        }, {
            invalid: "qs",
            expected: "params"
        }];
        for (let B of Q)
            if (A[B.invalid]) {
                let G = `'${B.invalid}' is not a valid configuration option. Please use '${B.expected}' instead. This library is using Axios for requests. Please see https://github.com/axios/axios to learn more about the valid request options.`;
                throw Error(G)
            }
    }
});
