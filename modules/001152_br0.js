var br0 = U((pS7, kr0) => {
    function xr9(A) {
        return {
            name: "Thrift",
            keywords: {
                keyword: "namespace const typedef struct enum service exception void oneway set list map required optional",
                built_in: "bool byte i16 i32 i64 double string binary",
                literal: "true false"
            },
            contains: [A.QUOTE_STRING_MODE, A.NUMBER_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, {
                className: "class",
                beginKeywords: "struct enum service exception",
                end: /\{/,
                illegal: /\n/,
                contains: [A.inherit(A.TITLE_MODE, {
                    starts: {
                        endsWithParent: !0,
                        excludeEnd: !0
                    }
                })]
            }, {
                begin: "\\b(set|list|map)\\s*<",
                end: ">",
                keywords: "bool byte i16 i32 i64 double string binary",
                contains: ["self"]
            }]
        }
    }
    kr0.exports = xr9
});
