var Xo0 = U((JS7, Jo0) => {
    function No9(A) {
        return {
            name: "Protocol Buffers",
            keywords: {
                keyword: "package import option optional required repeated group oneof",
                built_in: "double float int32 int64 uint32 uint64 sint32 sint64 fixed32 fixed64 sfixed32 sfixed64 bool string bytes",
                literal: "true false"
            },
            contains: [A.QUOTE_STRING_MODE, A.NUMBER_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                className: "class",
                beginKeywords: "message enum service",
                end: /\{/,
                illegal: /\n/,
                contains: [A.inherit(A.TITLE_MODE, {
                    starts: {
                        endsWithParent: !0,
                        excludeEnd: !0
                    }
                })]
            }, {
                className: "function",
                beginKeywords: "rpc",
                end: /[{;]/,
                excludeEnd: !0,
                keywords: "rpc returns"
            }, {
                begin: /^\s*[A-Z_]+(?=\s*=[^\n]+;$)/
            }]
        }
    }
    Jo0.exports = No9
});
