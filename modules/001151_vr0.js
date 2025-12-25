var vr0 = U((dS7, yr0) => {
    function Tr9(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function Pr9(A) {
        return xr0("(", A, ")?")
    }

    function xr0(...A) {
        return A.map((B) => Tr9(B)).join("")
    }

    function Sr9(A) {
        let Q = /[a-zA-Z_][a-zA-Z0-9_]*/,
            B = {
                className: "number",
                variants: [A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]
            };
        return {
            name: "Tcl",
            aliases: ["tk"],
            keywords: "after append apply array auto_execok auto_import auto_load auto_mkindex auto_mkindex_old auto_qualify auto_reset bgerror binary break catch cd chan clock close concat continue dde dict encoding eof error eval exec exit expr fblocked fconfigure fcopy file fileevent filename flush for foreach format gets glob global history http if incr info interp join lappend|10 lassign|10 lindex|10 linsert|10 list llength|10 load lrange|10 lrepeat|10 lreplace|10 lreverse|10 lsearch|10 lset|10 lsort|10 mathfunc mathop memory msgcat namespace open package parray pid pkg::create pkg_mkIndex platform platform::shell proc puts pwd read refchan regexp registry regsub|10 rename return safe scan seek set socket source split string subst switch tcl_endOfWord tcl_findLibrary tcl_startOfNextWord tcl_startOfPreviousWord tcl_wordBreakAfter tcl_wordBreakBefore tcltest tclvars tell time tm trace unknown unload unset update uplevel upvar variable vwait while",
            contains: [A.COMMENT(";[ \\t]*#", "$"), A.COMMENT("^[ \\t]*#", "$"), {
                beginKeywords: "proc",
                end: "[\\{]",
                excludeEnd: !0,
                contains: [{
                    className: "title",
                    begin: "[ \\t\\n\\r]+(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
                    end: "[ \\t\\n\\r]",
                    endsWithParent: !0,
                    excludeEnd: !0
                }]
            }, {
                className: "variable",
                variants: [{
                    begin: xr0(/\$/, Pr9(/::/), Q, "(::", Q, ")*")
                }, {
                    begin: "\\$\\{(::)?[a-zA-Z_]((::)?[a-zA-Z0-9_])*",
                    end: "\\}",
                    contains: [B]
                }]
            }, {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [A.inherit(A.QUOTE_STRING_MODE, {
                    illegal: null
                })]
            }, B]
        }
    }
    yr0.exports = Sr9
});
