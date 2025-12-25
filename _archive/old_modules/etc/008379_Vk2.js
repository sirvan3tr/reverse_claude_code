var Vk2 = O(() => {
    tu5 = Object.defineProperty, AE0 = 4 * K9, Bq = 5 * K9, $b = 2 * K9, syA = 2 * K9 + 2 * $b, br = {
        row: 0,
        column: 0
    }, fr = Symbol("INTERNAL");
    _0(hHA, "assertInternal");
    _0(ryA, "isPoint");
    _0(ev2, "setModule");
    eu5 = class {
        static {
            _0(this, "LookaheadIterator")
        } [0] = 0;
        language;
        constructor(A, Q, B) {
            hHA(A), this[0] = Q, this.language = B
        }
        get currentTypeId() {
            return U1._ts_lookahead_iterator_current_symbol(this[0])
        }
        get currentType() {
            return this.language.types[this.currentTypeId] || "ERROR"
        }
        delete() {
            U1._ts_lookahead_iterator_delete(this[0]), this[0] = 0
        }
        reset(A, Q) {
            if (U1._ts_lookahead_iterator_reset(this[0], A[0], Q)) return this.language = A, !0;
            return !1
        }
        resetState(A) {
            return Boolean(U1._ts_lookahead_iterator_reset_state(this[0], A))
        } [Symbol.iterator]() {
            return {
                next: _0(() => {
                    if (U1._ts_lookahead_iterator_next(this[0])) return {
                        done: !1,
                        value: this.currentType
                    };
                    return {
                        done: !0,
                        value: ""
                    }
                }, "next")
            }
        }
    };
    _0(ZE0, "getText");
    Am5 = class A {
        static {
            _0(this, "Tree")
        } [0] = 0;
        textCallback;
        language;
        constructor(Q, B, G, Z) {
            hHA(Q), this[0] = B, this.language = G, this.textCallback = Z
        }
        copy() {
            let Q = U1._ts_tree_copy(this[0]);
            return new A(fr, Q, this.language, this.textCallback)
        }
        delete() {
            U1._ts_tree_delete(this[0]), this[0] = 0
        }
        get rootNode() {
            return U1._ts_tree_root_node_wasm(this[0]), QX(this)
        }
        rootNodeWithOffset(Q, B) {
            let G = i2 + Bq;
            return U1.setValue(G, Q, "i32"), K_(G + K9, B), U1._ts_tree_root_node_with_offset_wasm(this[0]), QX(this)
        }
        edit(Q) {
            Qk2(Q), U1._ts_tree_edit_wasm(this[0])
        }
        walk() {
            return this.rootNode.walk()
        }
        getChangedRanges(Q) {
            if (!(Q instanceof A)) throw TypeError("Argument must be a Tree");
            U1._ts_tree_get_changed_ranges_wasm(this[0], Q[0]);
            let B = U1.getValue(i2, "i32"),
                G = U1.getValue(i2 + K9, "i32"),
                Z = Array(B);
            if (B > 0) {
                let Y = G;
                for (let J = 0; J < B; J++) Z[J] = yX1(Y), Y += syA;
                U1._free(G)
            }
            return Z
        }
        getIncludedRanges() {
            U1._ts_tree_included_ranges_wasm(this[0]);
            let Q = U1.getValue(i2, "i32"),
                B = U1.getValue(i2 + K9, "i32"),
                G = Array(Q);
            if (Q > 0) {
                let Z = B;
                for (let Y = 0; Y < Q; Y++) G[Y] = yX1(Z), Z += syA;
                U1._free(B)
            }
            return G
        }
    }, Qm5 = class A {
        static {
            _0(this, "TreeCursor")
        } [0] = 0;
        [1] = 0;
        [2] = 0;
        [3] = 0;
        tree;
        constructor(Q, B) {
            hHA(Q), this.tree = B, ML(this)
        }
        copy() {
            let Q = new A(fr, this.tree);
            return U1._ts_tree_cursor_copy_wasm(this.tree[0]), ML(Q), Q
        }
        delete() {
            QY(this), U1._ts_tree_cursor_delete_wasm(this.tree[0]), this[0] = this[1] = this[2] = 0
        }
        get currentNode() {
            return QY(this), U1._ts_tree_cursor_current_node_wasm(this.tree[0]), QX(this.tree)
        }
        get currentFieldId() {
            return QY(this), U1._ts_tree_cursor_current_field_id_wasm(this.tree[0])
        }
        get currentFieldName() {
            return this.tree.language.fields[this.currentFieldId]
        }
        get currentDepth() {
            return QY(this), U1._ts_tree_cursor_current_depth_wasm(this.tree[0])
        }
        get currentDescendantIndex() {
            return QY(this), U1._ts_tree_cursor_current_descendant_index_wasm(this.tree[0])
        }
        get nodeType() {
            return this.tree.language.types[this.nodeTypeId] || "ERROR"
        }
        get nodeTypeId() {
            return QY(this), U1._ts_tree_cursor_current_node_type_id_wasm(this.tree[0])
        }
        get nodeStateId() {
            return QY(this), U1._ts_tree_cursor_current_node_state_id_wasm(this.tree[0])
        }
        get nodeId() {
            return QY(this), U1._ts_tree_cursor_current_node_id_wasm(this.tree[0])
        }
        get nodeIsNamed() {
            return QY(this), U1._ts_tree_cursor_current_node_is_named_wasm(this.tree[0]) === 1
        }
        get nodeIsMissing() {
            return QY(this), U1._ts_tree_cursor_current_node_is_missing_wasm(this.tree[0]) === 1
        }
        get nodeText() {
            QY(this);
            let Q = U1._ts_tree_cursor_start_index_wasm(this.tree[0]),
                B = U1._ts_tree_cursor_end_index_wasm(this.tree[0]);
            U1._ts_tree_cursor_start_position_wasm(this.tree[0]);
            let G = d9A(i2);
            return ZE0(this.tree, Q, B, G)
        }
        get startPosition() {
            return QY(this), U1._ts_tree_cursor_start_position_wasm(this.tree[0]), d9A(i2)
        }
        get endPosition() {
            return QY(this), U1._ts_tree_cursor_end_position_wasm(this.tree[0]), d9A(i2)
        }
        get startIndex() {
            return QY(this), U1._ts_tree_cursor_start_index_wasm(this.tree[0])
        }
        get endIndex() {
            return QY(this), U1._ts_tree_cursor_end_index_wasm(this.tree[0])
        }
        gotoFirstChild() {
            QY(this);
            let Q = U1._ts_tree_cursor_goto_first_child_wasm(this.tree[0]);
            return ML(this), Q === 1
        }
        gotoLastChild() {
            QY(this);
            let Q = U1._ts_tree_cursor_goto_last_child_wasm(this.tree[0]);
            return ML(this), Q === 1
        }
        gotoParent() {
            QY(this);
            let Q = U1._ts_tree_cursor_goto_parent_wasm(this.tree[0]);
            return ML(this), Q === 1
        }
        gotoNextSibling() {
            QY(this);
            let Q = U1._ts_tree_cursor_goto_next_sibling_wasm(this.tree[0]);
            return ML(this), Q === 1
        }
        gotoPreviousSibling() {
            QY(this);
            let Q = U1._ts_tree_cursor_goto_previous_sibling_wasm(this.tree[0]);
            return ML(this), Q === 1
        }
        gotoDescendant(Q) {
            QY(this), U1._ts_tree_cursor_goto_descendant_wasm(this.tree[0], Q), ML(this)
        }
        gotoFirstChildForIndex(Q) {
            QY(this), U1.setValue(i2 + AE0, Q, "i32");
            let B = U1._ts_tree_cursor_goto_first_child_for_index_wasm(this.tree[0]);
            return ML(this), B === 1
        }
        gotoFirstChildForPosition(Q) {
            QY(this), K_(i2 + AE0, Q);
            let B = U1._ts_tree_cursor_goto_first_child_for_position_wasm(this.tree[0]);
            return ML(this), B === 1
        }
        reset(Q) {
            J8(Q), QY(this, i2 + Bq), U1._ts_tree_cursor_reset_wasm(this.tree[0]), ML(this)
        }
        resetTo(Q) {
            QY(this, i2), QY(Q, i2 + AE0), U1._ts_tree_cursor_reset_to_wasm(this.tree[0], Q.tree[0]), ML(this)
        }
    }, Bm5 = class {
        static {
            _0(this, "Node")
        } [0] = 0;
        _children;
        _namedChildren;
        constructor(A, {
            id: Q,
            tree: B,
            startIndex: G,
            startPosition: Z,
            other: Y
        }) {
            hHA(A), this[0] = Y, this.id = Q, this.tree = B, this.startIndex = G, this.startPosition = Z
        }
        id;
        startIndex;
        startPosition;
        tree;
        get typeId() {
            return J8(this), U1._ts_node_symbol_wasm(this.tree[0])
        }
        get grammarId() {
            return J8(this), U1._ts_node_grammar_symbol_wasm(this.tree[0])
        }
        get type() {
            return this.tree.language.types[this.typeId] || "ERROR"
        }
        get grammarType() {
            return this.tree.language.types[this.grammarId] || "ERROR"
        }
        get isNamed() {
            return J8(this), U1._ts_node_is_named_wasm(this.tree[0]) === 1
        }
        get isExtra() {
            return J8(this), U1._ts_node_is_extra_wasm(this.tree[0]) === 1
        }
        get isError() {
            return J8(this), U1._ts_node_is_error_wasm(this.tree[0]) === 1
        }
        get isMissing() {
            return J8(this), U1._ts_node_is_missing_wasm(this.tree[0]) === 1
        }
        get hasChanges() {
            return J8(this), U1._ts_node_has_changes_wasm(this.tree[0]) === 1
        }
        get hasError() {
            return J8(this), U1._ts_node_has_error_wasm(this.tree[0]) === 1
        }
        get endIndex() {
            return J8(this), U1._ts_node_end_index_wasm(this.tree[0])
        }
        get endPosition() {
            return J8(this), U1._ts_node_end_point_wasm(this.tree[0]), d9A(i2)
        }
        get text() {
            return ZE0(this.tree, this.startIndex, this.endIndex, this.startPosition)
        }
        get parseState() {
            return J8(this), U1._ts_node_parse_state_wasm(this.tree[0])
        }
        get nextParseState() {
            return J8(this), U1._ts_node_next_parse_state_wasm(this.tree[0])
        }
        equals(A) {
            return this.tree === A.tree && this.id === A.id
        }
        child(A) {
            return J8(this), U1._ts_node_child_wasm(this.tree[0], A), QX(this.tree)
        }
        namedChild(A) {
            return J8(this), U1._ts_node_named_child_wasm(this.tree[0], A), QX(this.tree)
        }
        childForFieldId(A) {
            return J8(this), U1._ts_node_child_by_field_id_wasm(this.tree[0], A), QX(this.tree)
        }
        childForFieldName(A) {
            let Q = this.tree.language.fields.indexOf(A);
            if (Q !== -1) return this.childForFieldId(Q);
            return null
        }
        fieldNameForChild(A) {
            J8(this);
            let Q = U1._ts_node_field_name_for_child_wasm(this.tree[0], A);
            if (!Q) return null;
            return U1.AsciiToString(Q)
        }
        fieldNameForNamedChild(A) {
            J8(this);
            let Q = U1._ts_node_field_name_for_named_child_wasm(this.tree[0], A);
            if (!Q) return null;
            return U1.AsciiToString(Q)
        }
        childrenForFieldName(A) {
            let Q = this.tree.language.fields.indexOf(A);
            if (Q !== -1 && Q !== 0) return this.childrenForFieldId(Q);
            return []
        }
        childrenForFieldId(A) {
            J8(this), U1._ts_node_children_by_field_id_wasm(this.tree[0], A);
            let Q = U1.getValue(i2, "i32"),
                B = U1.getValue(i2 + K9, "i32"),
                G = Array(Q);
            if (Q > 0) {
                let Z = B;
                for (let Y = 0; Y < Q; Y++) G[Y] = QX(this.tree, Z), Z += Bq;
                U1._free(B)
            }
            return G
        }
        firstChildForIndex(A) {
            J8(this);
            let Q = i2 + Bq;
            return U1.setValue(Q, A, "i32"), U1._ts_node_first_child_for_byte_wasm(this.tree[0]), QX(this.tree)
        }
        firstNamedChildForIndex(A) {
            J8(this);
            let Q = i2 + Bq;
            return U1.setValue(Q, A, "i32"), U1._ts_node_first_named_child_for_byte_wasm(this.tree[0]), QX(this.tree)
        }
        get childCount() {
            return J8(this), U1._ts_node_child_count_wasm(this.tree[0])
        }
        get namedChildCount() {
            return J8(this), U1._ts_node_named_child_count_wasm(this.tree[0])
        }
        get firstChild() {
            return this.child(0)
        }
        get firstNamedChild() {
            return this.namedChild(0)
        }
        get lastChild() {
            return this.child(this.childCount - 1)
        }
        get lastNamedChild() {
            return this.namedChild(this.namedChildCount - 1)
        }
        get children() {
            if (!this._children) {
                J8(this), U1._ts_node_children_wasm(this.tree[0]);
                let A = U1.getValue(i2, "i32"),
                    Q = U1.getValue(i2 + K9, "i32");
                if (this._children = Array(A), A > 0) {
                    let B = Q;
                    for (let G = 0; G < A; G++) this._children[G] = QX(this.tree, B), B += Bq;
                    U1._free(Q)
                }
            }
            return this._children
        }
        get namedChildren() {
            if (!this._namedChildren) {
                J8(this), U1._ts_node_named_children_wasm(this.tree[0]);
                let A = U1.getValue(i2, "i32"),
                    Q = U1.getValue(i2 + K9, "i32");
                if (this._namedChildren = Array(A), A > 0) {
                    let B = Q;
                    for (let G = 0; G < A; G++) this._namedChildren[G] = QX(this.tree, B), B += Bq;
                    U1._free(Q)
                }
            }
            return this._namedChildren
        }
        descendantsOfType(A, Q = br, B = br) {
            if (!Array.isArray(A)) A = [A];
            let G = [],
                Z = this.tree.language.types;
            for (let W of A)
                if (W == "ERROR") G.push(65535);
            for (let W = 0, K = Z.length; W < K; W++)
                if (A.includes(Z[W])) G.push(W);
            let Y = U1._malloc(K9 * G.length);
            for (let W = 0, K = G.length; W < K; W++) U1.setValue(Y + W * K9, G[W], "i32");
            J8(this), U1._ts_node_descendants_of_type_wasm(this.tree[0], Y, G.length, Q.row, Q.column, B.row, B.column);
            let J = U1.getValue(i2, "i32"),
                X = U1.getValue(i2 + K9, "i32"),
                I = Array(J);
            if (J > 0) {
                let W = X;
                for (let K = 0; K < J; K++) I[K] = QX(this.tree, W), W += Bq
            }
            return U1._free(X), U1._free(Y), I
        }
        get nextSibling() {
            return J8(this), U1._ts_node_next_sibling_wasm(this.tree[0]), QX(this.tree)
        }
        get previousSibling() {
            return J8(this), U1._ts_node_prev_sibling_wasm(this.tree[0]), QX(this.tree)
        }
        get nextNamedSibling() {
            return J8(this), U1._ts_node_next_named_sibling_wasm(this.tree[0]), QX(this.tree)
        }
        get previousNamedSibling() {
            return J8(this), U1._ts_node_prev_named_sibling_wasm(this.tree[0]), QX(this.tree)
        }
        get descendantCount() {
            return J8(this), U1._ts_node_descendant_count_wasm(this.tree[0])
        }
        get parent() {
            return J8(this), U1._ts_node_parent_wasm(this.tree[0]), QX(this.tree)
        }
        childWithDescendant(A) {
            return J8(this), J8(A, 1), U1._ts_node_child_with_descendant_wasm(this.tree[0]), QX(this.tree)
        }
        descendantForIndex(A, Q = A) {
            if (typeof A !== "number" || typeof Q !== "number") throw Error("Arguments must be numbers");
            J8(this);
            let B = i2 + Bq;
            return U1.setValue(B, A, "i32"), U1.setValue(B + K9, Q, "i32"), U1._ts_node_descendant_for_index_wasm(this.tree[0]), QX(this.tree)
        }
        namedDescendantForIndex(A, Q = A) {
            if (typeof A !== "number" || typeof Q !== "number") throw Error("Arguments must be numbers");
            J8(this);
            let B = i2 + Bq;
            return U1.setValue(B, A, "i32"), U1.setValue(B + K9, Q, "i32"), U1._ts_node_named_descendant_for_index_wasm(this.tree[0]), QX(this.tree)
        }
        descendantForPosition(A, Q = A) {
            if (!ryA(A) || !ryA(Q)) throw Error("Arguments must be {row, column} objects");
            J8(this);
            let B = i2 + Bq;
            return K_(B, A), K_(B + $b, Q), U1._ts_node_descendant_for_position_wasm(this.tree[0]), QX(this.tree)
        }
        namedDescendantForPosition(A, Q = A) {
            if (!ryA(A) || !ryA(Q)) throw Error("Arguments must be {row, column} objects");
            J8(this);
            let B = i2 + Bq;
            return K_(B, A), K_(B + $b, Q), U1._ts_node_named_descendant_for_position_wasm(this.tree[0]), QX(this.tree)
        }
        walk() {
            return J8(this), U1._ts_tree_cursor_new_wasm(this.tree[0]), new Qm5(fr, this.tree)
        }
        edit(A) {
            if (this.startIndex >= A.oldEndIndex) {
                this.startIndex = A.newEndIndex + (this.startIndex - A.oldEndIndex);
                let Q, B;
                if (this.startPosition.row > A.oldEndPosition.row) Q = this.startPosition.row - A.oldEndPosition.row, B = this.startPosition.column;
                else if (Q = 0, B = this.startPosition.column, this.startPosition.column >= A.oldEndPosition.column) B = this.startPosition.column - A.oldEndPosition.column;
                if (Q > 0) this.startPosition.row += Q, this.startPosition.column = B;
                else this.startPosition.column += B
            } else if (this.startIndex > A.startIndex) this.startIndex = A.newEndIndex, this.startPosition.row = A.newEndPosition.row, this.startPosition.column = A.newEndPosition.column
        }
        toString() {
            J8(this);
            let A = U1._ts_node_to_string_wasm(this.tree[0]),
                Q = U1.AsciiToString(A);
            return U1._free(A), Q
        }
    };
    _0(GE0, "unmarshalCaptures");
    _0(J8, "marshalNode");
    _0(QX, "unmarshalNode");
    _0(QY, "marshalTreeCursor");
    _0(ML, "unmarshalTreeCursor");
    _0(K_, "marshalPoint");
    _0(d9A, "unmarshalPoint");
    _0(Ak2, "marshalRange");
    _0(yX1, "unmarshalRange");
    _0(Qk2, "marshalEdit");
    _0(Bk2, "unmarshalLanguageMetadata");
    Ym5 = /[\w-]+/g, amZ = {
        Zero: 0,
        ZeroOrOne: 1,
        ZeroOrMore: 2,
        One: 3,
        OneOrMore: 4
    }, tv2 = _0((A) => A.type === "capture", "isCaptureStep"), YE0 = _0((A) => A.type === "string", "isStringStep"), DS = {
        Syntax: 1,
        NodeName: 2,
        FieldName: 3,
        CaptureName: 4,
        PatternStructure: 5
    }, oyA = class A extends Error {
        constructor(Q, B, G, Z) {
            super(A.formatMessage(Q, B));
            this.kind = Q, this.info = B, this.index = G, this.length = Z, this.name = "QueryError"
        }
        static {
            _0(this, "QueryError")
        }
        static formatMessage(Q, B) {
            switch (Q) {
                case DS.NodeName:
                    return `Bad node name '${B.word}'`;
                case DS.FieldName:
                    return `Bad field name '${B.word}'`;
                case DS.CaptureName:
                    return `Bad capture name @${B.word}`;
                case DS.PatternStructure:
                    return `Bad pattern structure at offset ${B.suffix}`;
                case DS.Syntax:
                    return `Bad syntax at offset ${B.suffix}`
            }
        }
    };
    _0(Gk2, "parseAnyPredicate");
    _0(Zk2, "parseMatchPredicate");
    _0(Yk2, "parseAnyOfPredicate");
    _0(Jk2, "parseIsPredicate");
    _0(Xk2, "parseSetDirective");
    _0(Ik2, "parsePattern");
    Jm5 = class {
        static {
            _0(this, "Query")
        } [0] = 0;
        exceededMatchLimit;
        textPredicates;
        captureNames;
        captureQuantifiers;
        predicates;
        setProperties;
        assertedProperties;
        refutedProperties;
        matchLimit;
        constructor(A, Q) {
            let B = U1.lengthBytesUTF8(Q),
                G = U1._malloc(B + 1);
            U1.stringToUTF8(Q, G, B + 1);
            let Z = U1._ts_query_new(A[0], G, B, i2, i2 + K9);
            if (!Z) {
                let z = U1.getValue(i2 + K9, "i32"),
                    $ = U1.getValue(i2, "i32"),
                    L = U1.UTF8ToString(G, $).length,
                    N = Q.slice(L, L + 100).split(`
`)[0],
                    M = N.match(Ym5)?.[0] ?? "";
                switch (U1._free(G), z) {
                    case DS.Syntax:
                        throw new oyA(DS.Syntax, {
                            suffix: `${L}: '${N}'...`
                        }, L, 0);
                    case DS.NodeName:
                        throw new oyA(z, {
                            word: M
                        }, L, M.length);
                    case DS.FieldName:
                        throw new oyA(z, {
                            word: M
                        }, L, M.length);
                    case DS.CaptureName:
                        throw new oyA(z, {
                            word: M
                        }, L, M.length);
                    case DS.PatternStructure:
                        throw new oyA(z, {
                            suffix: `${L}: '${N}'...`
                        }, L, 0)
                }
            }
            let Y = U1._ts_query_string_count(Z),
                J = U1._ts_query_capture_count(Z),
                X = U1._ts_query_pattern_count(Z),
                I = Array(J),
                W = Array(X),
                K = Array(Y);
            for (let z = 0; z < J; z++) {
                let $ = U1._ts_query_capture_name_for_id(Z, z, i2),
                    L = U1.getValue(i2, "i32");
                I[z] = U1.UTF8ToString($, L)
            }
            for (let z = 0; z < X; z++) {
                let $ = Array(J);
                for (let L = 0; L < J; L++) {
                    let N = U1._ts_query_capture_quantifier_for_id(Z, z, L);
                    $[L] = N
                }
                W[z] = $
            }
            for (let z = 0; z < Y; z++) {
                let $ = U1._ts_query_string_value_for_id(Z, z, i2),
                    L = U1.getValue(i2, "i32");
                K[z] = U1.UTF8ToString($, L)
            }
            let V = Array(X),
                H = Array(X),
                D = Array(X),
                F = Array(X),
                E = Array(X);
            for (let z = 0; z < X; z++) {
                let $ = U1._ts_query_predicates_for_pattern(Z, z, i2),
                    L = U1.getValue(i2, "i32");
                F[z] = [], E[z] = [];
                let N = [],
                    M = $;
                for (let R = 0; R < L; R++) {
                    let j = U1.getValue(M, "i32");
                    M += K9;
                    let P = U1.getValue(M, "i32");
                    M += K9, Ik2(z, j, P, I, K, N, E, F, V, H, D)
                }
                Object.freeze(E[z]), Object.freeze(F[z]), Object.freeze(V[z]), Object.freeze(H[z]), Object.freeze(D[z])
            }
            U1._free(G), this[0] = Z, this.captureNames = I, this.captureQuantifiers = W, this.textPredicates = E, this.predicates = F, this.setProperties = V, this.assertedProperties = H, this.refutedProperties = D, this.exceededMatchLimit = !1
        }
        delete() {
            U1._ts_query_delete(this[0]), this[0] = 0
        }
        matches(A, Q = {}) {
            let B = Q.startPosition ?? br,
                G = Q.endPosition ?? br,
                Z = Q.startIndex ?? 0,
                Y = Q.endIndex ?? 0,
                J = Q.matchLimit ?? 4294967295,
                X = Q.maxStartDepth ?? 4294967295,
                I = Q.timeoutMicros ?? 0,
                W = Q.progressCallback;
            if (typeof J !== "number") throw Error("Arguments must be numbers");
            if (this.matchLimit = J, Y !== 0 && Z > Y) throw Error("`startIndex` cannot be greater than `endIndex`");
            if (G !== br && (B.row > G.row || B.row === G.row && B.column > G.column)) throw Error("`startPosition` cannot be greater than `endPosition`");
            if (W) U1.currentQueryProgressCallback = W;
            J8(A), U1._ts_query_matches_wasm(this[0], A.tree[0], B.row, B.column, G.row, G.column, Z, Y, J, X, I);
            let K = U1.getValue(i2, "i32"),
                V = U1.getValue(i2 + K9, "i32"),
                H = U1.getValue(i2 + 2 * K9, "i32"),
                D = Array(K);
            this.exceededMatchLimit = Boolean(H);
            let F = 0,
                E = V;
            for (let z = 0; z < K; z++) {
                let $ = U1.getValue(E, "i32");
                E += K9;
                let L = U1.getValue(E, "i32");
                E += K9;
                let N = Array(L);
                if (E = GE0(this, A.tree, E, $, N), this.textPredicates[$].every((M) => M(N))) {
                    D[F] = {
                        pattern: $,
                        patternIndex: $,
                        captures: N
                    };
                    let M = this.setProperties[$];
                    D[F].setProperties = M;
                    let R = this.assertedProperties[$];
                    D[F].assertedProperties = R;
                    let j = this.refutedProperties[$];
                    D[F].refutedProperties = j, F++
                }
            }
            return D.length = F, U1._free(V), U1.currentQueryProgressCallback = null, D
        }
        captures(A, Q = {}) {
            let B = Q.startPosition ?? br,
                G = Q.endPosition ?? br,
                Z = Q.startIndex ?? 0,
                Y = Q.endIndex ?? 0,
                J = Q.matchLimit ?? 4294967295,
                X = Q.maxStartDepth ?? 4294967295,
                I = Q.timeoutMicros ?? 0,
                W = Q.progressCallback;
            if (typeof J !== "number") throw Error("Arguments must be numbers");
            if (this.matchLimit = J, Y !== 0 && Z > Y) throw Error("`startIndex` cannot be greater than `endIndex`");
            if (G !== br && (B.row > G.row || B.row === G.row && B.column > G.column)) throw Error("`startPosition` cannot be greater than `endPosition`");
            if (W) U1.currentQueryProgressCallback = W;
            J8(A), U1._ts_query_captures_wasm(this[0], A.tree[0], B.row, B.column, G.row, G.column, Z, Y, J, X, I);
            let K = U1.getValue(i2, "i32"),
                V = U1.getValue(i2 + K9, "i32"),
                H = U1.getValue(i2 + 2 * K9, "i32"),
                D = [];
            this.exceededMatchLimit = Boolean(H);
            let F = [],
                E = V;
            for (let z = 0; z < K; z++) {
                let $ = U1.getValue(E, "i32");
                E += K9;
                let L = U1.getValue(E, "i32");
                E += K9;
                let N = U1.getValue(E, "i32");
                if (E += K9, F.length = L, E = GE0(this, A.tree, E, $, F), this.textPredicates[$].every((M) => M(F))) {
                    let M = F[N],
                        R = this.setProperties[$];
                    M.setProperties = R;
                    let j = this.assertedProperties[$];
                    M.assertedProperties = j;
                    let P = this.refutedProperties[$];
                    M.refutedProperties = P, D.push(M)
                }
            }
            return U1._free(V), U1.currentQueryProgressCallback = null, D
        }
        predicatesForPattern(A) {
            return this.predicates[A]
        }
        disableCapture(A) {
            let Q = U1.lengthBytesUTF8(A),
                B = U1._malloc(Q + 1);
            U1.stringToUTF8(A, B, Q + 1), U1._ts_query_disable_capture(this[0], B, Q), U1._free(B)
        }
        disablePattern(A) {
            if (A >= this.predicates.length) throw Error(`Pattern index is ${A} but the pattern count is ${this.predicates.length}`);
            U1._ts_query_disable_pattern(this[0], A)
        }
        didExceedMatchLimit() {
            return this.exceededMatchLimit
        }
        startIndexForPattern(A) {
            if (A >= this.predicates.length) throw Error(`Pattern index is ${A} but the pattern count is ${this.predicates.length}`);
            return U1._ts_query_start_byte_for_pattern(this[0], A)
        }
        endIndexForPattern(A) {
            if (A >= this.predicates.length) throw Error(`Pattern index is ${A} but the pattern count is ${this.predicates.length}`);
            return U1._ts_query_end_byte_for_pattern(this[0], A)
        }
        patternCount() {
            return U1._ts_query_pattern_count(this[0])
        }
        captureIndexForName(A) {
            return this.captureNames.indexOf(A)
        }
        isPatternRooted(A) {
            return U1._ts_query_is_pattern_rooted(this[0], A) === 1
        }
        isPatternNonLocal(A) {
            return U1._ts_query_is_pattern_non_local(this[0], A) === 1
        }
        isPatternGuaranteedAtStep(A) {
            return U1._ts_query_is_pattern_guaranteed_at_step(this[0], A) === 1
        }
    }, Xm5 = /^tree_sitter_\w+$/, vX1 = class A {
        static {
            _0(this, "Language")
        } [0] = 0;
        types;
        fields;
        constructor(Q, B) {
            hHA(Q), this[0] = B, this.types = Array(U1._ts_language_symbol_count(this[0]));
            for (let G = 0, Z = this.types.length; G < Z; G++)
                if (U1._ts_language_symbol_type(this[0], G) < 2) this.types[G] = U1.UTF8ToString(U1._ts_language_symbol_name(this[0], G));
            this.fields = Array(U1._ts_language_field_count(this[0]) + 1);
            for (let G = 0, Z = this.fields.length; G < Z; G++) {
                let Y = U1._ts_language_field_name_for_id(this[0], G);
                if (Y !== 0) this.fields[G] = U1.UTF8ToString(Y);
                else this.fields[G] = null
            }
        }
        get name() {
            let Q = U1._ts_language_name(this[0]);
            if (Q === 0) return null;
            return U1.UTF8ToString(Q)
        }
        get version() {
            return U1._ts_language_version(this[0])
        }
        get abiVersion() {
            return U1._ts_language_abi_version(this[0])
        }
        get metadata() {
            U1._ts_language_metadata(this[0]);
            let Q = U1.getValue(i2, "i32"),
                B = U1.getValue(i2 + K9, "i32");
            if (Q === 0) return null;
            return Bk2(B)
        }
        get fieldCount() {
            return this.fields.length - 1
        }
        get stateCount() {
            return U1._ts_language_state_count(this[0])
        }
        fieldIdForName(Q) {
            let B = this.fields.indexOf(Q);
            return B !== -1 ? B : null
        }
        fieldNameForId(Q) {
            return this.fields[Q] ?? null
        }
        idForNodeType(Q, B) {
            let G = U1.lengthBytesUTF8(Q),
                Z = U1._malloc(G + 1);
            U1.stringToUTF8(Q, Z, G + 1);
            let Y = U1._ts_language_symbol_for_name(this[0], Z, G, B ? 1 : 0);
            return U1._free(Z), Y || null
        }
        get nodeTypeCount() {
            return U1._ts_language_symbol_count(this[0])
        }
        nodeTypeForId(Q) {
            let B = U1._ts_language_symbol_name(this[0], Q);
            return B ? U1.UTF8ToString(B) : null
        }
        nodeTypeIsNamed(Q) {
            return U1._ts_language_type_is_named_wasm(this[0], Q) ? !0 : !1
        }
        nodeTypeIsVisible(Q) {
            return U1._ts_language_type_is_visible_wasm(this[0], Q) ? !0 : !1
        }
        get supertypes() {
            U1._ts_language_supertypes_wasm(this[0]);
            let Q = U1.getValue(i2, "i32"),
                B = U1.getValue(i2 + K9, "i32"),
                G = Array(Q);
            if (Q > 0) {
                let Z = B;
                for (let Y = 0; Y < Q; Y++) G[Y] = U1.getValue(Z, "i16"), Z += sv2
            }
            return G
        }
        subtypes(Q) {
            U1._ts_language_subtypes_wasm(this[0], Q);
            let B = U1.getValue(i2, "i32"),
                G = U1.getValue(i2 + K9, "i32"),
                Z = Array(B);
            if (B > 0) {
                let Y = G;
                for (let J = 0; J < B; J++) Z[J] = U1.getValue(Y, "i16"), Y += sv2
            }
            return Z
        }
        nextState(Q, B) {
            return U1._ts_language_next_state(this[0], Q, B)
        }
        lookaheadIterator(Q) {
            let B = U1._ts_lookahead_iterator_new(this[0], Q);
            if (B) return new eu5(fr, B, this);
            return null
        }
        query(Q) {
            return console.warn("Language.query is deprecated. Use new Query(language, source) instead."), new Jm5(this, Q)
        }
        static async load(Q) {
            let B;
            if (Q instanceof Uint8Array) B = Promise.resolve(Q);
            else if (globalThis.process?.versions.node) B = (await import("fs/promises")).readFile(Q);
            else B = fetch(Q).then((X) => X.arrayBuffer().then((I) => {
                if (X.ok) return new Uint8Array(I);
                else {
                    let W = new TextDecoder("utf-8").decode(I);
                    throw Error(`Language.load failed with status ${X.status}.

${W}`)
                }
            }));
            let G = await U1.loadWebAssemblyModule(await B, {
                    loadAsync: !0
                }),
                Z = Object.keys(G),
                Y = Z.find((X) => Xm5.test(X) && !X.includes("external_scanner_"));
            if (!Y) throw console.log(`Couldn't find language function in WASM file. Symbols:
${JSON.stringify(Z,null,2)}`), Error("Language.load failed: no language function found in WASM file");
            let J = G[Y]();
            return new A(fr, J)
        }
    }, Im5 = (() => {
        var _scriptName = require("url").pathToFileURL(__filename).href;
        return async function(moduleArg = {}) {
            var moduleRtn, Module = moduleArg,
                readyPromiseResolve, readyPromiseReject, readyPromise = new Promise((A, Q) => {
                    readyPromiseResolve = A, readyPromiseReject = Q
                }),
                ENVIRONMENT_IS_WEB = typeof window == "object",
                ENVIRONMENT_IS_WORKER = typeof WorkerGlobalScope < "u",
                ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && process.type != "renderer",
                ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;
            if (ENVIRONMENT_IS_NODE) {
                let {
                    createRequire: A
                } = await import("module");
                var require = A(require("url").pathToFileURL(__filename).href)
            }
            Module.currentQueryProgressCallback = null, Module.currentProgressCallback = null, Module.currentLogCallback = null, Module.currentParseCallback = null;
            var moduleOverrides = Object.assign({}, Module),
                arguments_ = [],
                thisProgram = "./this.program",
                quit_ = _0((A, Q) => {
                    throw Q
                }, "quit_"),
                scriptDirectory = "";

            function locateFile(A) {
                if (Module.locateFile) return Module.locateFile(A, scriptDirectory);
                return scriptDirectory + A
            }
            _0(locateFile, "locateFile");
            var readAsync, readBinary;
            if (ENVIRONMENT_IS_NODE) {
                var fs = require("fs"),
                    nodePath = require("path");
                if (!require("url").pathToFileURL(__filename).href.startsWith("data:")) scriptDirectory = nodePath.dirname(require("url").fileURLToPath(require("url").pathToFileURL(__filename).href)) + "/";
                if (readBinary = _0((A) => {
                        A = isFileURI(A) ? new URL(A) : A;
                        var Q = fs.readFileSync(A);
                        return Q
                    }, "readBinary"), readAsync = _0(async (A, Q = !0) => {
                        A = isFileURI(A) ? new URL(A) : A;
                        var B = fs.readFileSync(A, Q ? void 0 : "utf8");
                        return B
                    }, "readAsync"), !Module.thisProgram && process.argv.length > 1) thisProgram = process.argv[1].replace(/\\/g, "/");
                arguments_ = process.argv.slice(2), quit_ = _0((A, Q) => {
                    throw process.exitCode = A, Q
                }, "quit_")
            } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
                if (ENVIRONMENT_IS_WORKER) scriptDirectory = self.location.href;
                else if (typeof document < "u" && document.currentScript) scriptDirectory = document.currentScript.src;
                if (_scriptName) scriptDirectory = _scriptName;
                if (scriptDirectory.startsWith("blob:")) scriptDirectory = "";
                else scriptDirectory = scriptDirectory.slice(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
                {
                    if (ENVIRONMENT_IS_WORKER) readBinary = _0((A) => {
                        var Q = new XMLHttpRequest;
                        return Q.open("GET", A, !1), Q.responseType = "arraybuffer", Q.send(null), new Uint8Array(Q.response)
                    }, "readBinary");
                    readAsync = _0(async (A) => {
                        if (isFileURI(A)) return new Promise((B, G) => {
                            var Z = new XMLHttpRequest;
                            Z.open("GET", A, !0), Z.responseType = "arraybuffer", Z.onload = () => {
                                if (Z.status == 200 || Z.status == 0 && Z.response) {
                                    B(Z.response);
                                    return
                                }
                                G(Z.status)
                            }, Z.onerror = G, Z.send(null)
                        });
                        var Q = await fetch(A, {
                            credentials: "same-origin"
                        });
                        if (Q.ok) return Q.arrayBuffer();
                        throw Error(Q.status + " : " + Q.url)
                    }, "readAsync")
                }
            }
            var out = Module.print || console.log.bind(console),
                err = Module.printErr || console.error.bind(console);
            if (Object.assign(Module, moduleOverrides), moduleOverrides = null, Module.arguments) arguments_ = Module.arguments;
            if (Module.thisProgram) thisProgram = Module.thisProgram;
            var dynamicLibraries = Module.dynamicLibraries || [],
                wasmBinary = Module.wasmBinary,
                wasmMemory, ABORT = !1,
                EXITSTATUS;

            function assert(A, Q) {
                if (!A) abort(Q)
            }
            _0(assert, "assert");
            var HEAP, HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAP64, HEAPU64, HEAPF64, HEAP_DATA_VIEW, runtimeInitialized = !1,
                isFileURI = _0((A) => A.startsWith("file://"), "isFileURI");

            function updateMemoryViews() {
                var A = wasmMemory.buffer;
                Module.HEAP_DATA_VIEW = HEAP_DATA_VIEW = new DataView(A), Module.HEAP8 = HEAP8 = new Int8Array(A), Module.HEAP16 = HEAP16 = new Int16Array(A), Module.HEAPU8 = HEAPU8 = new Uint8Array(A), Module.HEAPU16 = HEAPU16 = new Uint16Array(A), Module.HEAP32 = HEAP32 = new Int32Array(A), Module.HEAPU32 = HEAPU32 = new Uint32Array(A), Module.HEAPF32 = HEAPF32 = new Float32Array(A), Module.HEAPF64 = HEAPF64 = new Float64Array(A), Module.HEAP64 = HEAP64 = new BigInt64Array(A), Module.HEAPU64 = HEAPU64 = new BigUint64Array(A)
            }
            if (_0(updateMemoryViews, "updateMemoryViews"), Module.wasmMemory) wasmMemory = Module.wasmMemory;
            else {
                var INITIAL_MEMORY = Module.INITIAL_MEMORY || 33554432;
                wasmMemory = new WebAssembly.Memory({
                    initial: INITIAL_MEMORY / 65536,
                    maximum: 32768
                })
            }
            updateMemoryViews();
            var __RELOC_FUNCS__ = [];

            function preRun() {
                if (Module.preRun) {
                    if (typeof Module.preRun == "function") Module.preRun = [Module.preRun];
                    while (Module.preRun.length) addOnPreRun(Module.preRun.shift())
                }
                callRuntimeCallbacks(onPreRuns)
            }
            _0(preRun, "preRun");

            function initRuntime() {
                runtimeInitialized = !0, callRuntimeCallbacks(__RELOC_FUNCS__), wasmExports.__wasm_call_ctors(), callRuntimeCallbacks(onPostCtors)
            }
            _0(initRuntime, "initRuntime");

            function preMain() {}
            _0(preMain, "preMain");

            function postRun() {
                if (Module.postRun) {
                    if (typeof Module.postRun == "function") Module.postRun = [Module.postRun];
                    while (Module.postRun.length) addOnPostRun(Module.postRun.shift())
                }
                callRuntimeCallbacks(onPostRuns)
            }
            _0(postRun, "postRun");
            var runDependencies = 0,
                dependenciesFulfilled = null;

            function getUniqueRunDependency(A) {
                return A
            }
            _0(getUniqueRunDependency, "getUniqueRunDependency");

            function addRunDependency(A) {
                runDependencies++, Module.monitorRunDependencies?.(runDependencies)
            }
            _0(addRunDependency, "addRunDependency");

            function removeRunDependency(A) {
                if (runDependencies--, Module.monitorRunDependencies?.(runDependencies), runDependencies == 0) {
                    if (dependenciesFulfilled) {
                        var Q = dependenciesFulfilled;
                        dependenciesFulfilled = null, Q()
                    }
                }
            }
            _0(removeRunDependency, "removeRunDependency");

            function abort(A) {
                Module.onAbort?.(A), A = "Aborted(" + A + ")", err(A), ABORT = !0, A += ". Build with -sASSERTIONS for more info.";
                var Q = new WebAssembly.RuntimeError(A);
                throw readyPromiseReject(Q), Q
            }
            _0(abort, "abort");
            var wasmBinaryFile;

            function findWasmBinary() {
                if (Module.locateFile) return locateFile("tree-sitter.wasm");
                return new URL("tree-sitter.wasm", require("url").pathToFileURL(__filename).href).href
            }
            _0(findWasmBinary, "findWasmBinary");

            function getBinarySync(A) {
                if (A == wasmBinaryFile && wasmBinary) return new Uint8Array(wasmBinary);
                if (readBinary) return readBinary(A);
                throw "both async and sync fetching of the wasm failed"
            }
            _0(getBinarySync, "getBinarySync");
            async function getWasmBinary(A) {
                if (!wasmBinary) try {
                    var Q = await readAsync(A);
                    return new Uint8Array(Q)
                } catch {}
                return getBinarySync(A)
            }
            _0(getWasmBinary, "getWasmBinary");
            async function instantiateArrayBuffer(A, Q) {
                try {
                    var B = await getWasmBinary(A),
                        G = await WebAssembly.instantiate(B, Q);
                    return G
                } catch (Z) {
                    err(`failed to asynchronously prepare wasm: ${Z}`), abort(Z)
                }
            }
            _0(instantiateArrayBuffer, "instantiateArrayBuffer");
            async function instantiateAsync(A, Q, B) {
                if (!A && typeof WebAssembly.instantiateStreaming == "function" && !isFileURI(Q) && !ENVIRONMENT_IS_NODE) try {
                    var G = fetch(Q, {
                            credentials: "same-origin"
                        }),
                        Z = await WebAssembly.instantiateStreaming(G, B);
                    return Z
                } catch (Y) {
                    err(`wasm streaming compile failed: ${Y}`), err("falling back to ArrayBuffer instantiation")
                }
                return instantiateArrayBuffer(Q, B)
            }
            _0(instantiateAsync, "instantiateAsync");

            function getWasmImports() {
                return {
                    env: wasmImports,
                    wasi_snapshot_preview1: wasmImports,
                    "GOT.mem": new Proxy(wasmImports, GOTHandler),
                    "GOT.func": new Proxy(wasmImports, GOTHandler)
                }
            }
            _0(getWasmImports, "getWasmImports");
            async function createWasm() {
                function A(Y, J) {
                    wasmExports = Y.exports, wasmExports = relocateExports(wasmExports, 1024);
                    var X = getDylinkMetadata(J);
                    if (X.neededDynlibs) dynamicLibraries = X.neededDynlibs.concat(dynamicLibraries);
                    return mergeLibSymbols(wasmExports, "main"), LDSO.init(), loadDylibs(), __RELOC_FUNCS__.push(wasmExports.__wasm_apply_data_relocs), removeRunDependency("wasm-instantiate"), wasmExports
                }
                _0(A, "receiveInstance"), addRunDependency("wasm-instantiate");

                function Q(Y) {
                    return A(Y.instance, Y.module)
                }
                _0(Q, "receiveInstantiationResult");
                var B = getWasmImports();
                if (Module.instantiateWasm) return new Promise((Y, J) => {
                    Module.instantiateWasm(B, (X, I) => {
                        A(X, I), Y(X.exports)
                    })
                });
                wasmBinaryFile ??= findWasmBinary();
                try {
                    var G = await instantiateAsync(wasmBinary, wasmBinaryFile, B),
                        Z = Q(G);
                    return Z
                } catch (Y) {
                    return readyPromiseReject(Y), Promise.reject(Y)
                }
            }
            _0(createWasm, "createWasm");
            var ASM_CONSTS = {};
            class ExitStatus {
                static {
                    _0(this, "ExitStatus")
                }
                name = "ExitStatus";
                constructor(A) {
                    this.message = `Program terminated with exit(${A})`, this.status = A
                }
            }
            var GOT = {},
                currentModuleWeakSymbols = new Set([]),
                GOTHandler = {
                    get(A, Q) {
                        var B = GOT[Q];
                        if (!B) B = GOT[Q] = new WebAssembly.Global({
                            value: "i32",
                            mutable: !0
                        });
                        if (!currentModuleWeakSymbols.has(Q)) B.required = !0;
                        return B
                    }
                },
                LE_HEAP_LOAD_F32 = _0((A) => HEAP_DATA_VIEW.getFloat32(A, !0), "LE_HEAP_LOAD_F32"),
                LE_HEAP_LOAD_F64 = _0((A) => HEAP_DATA_VIEW.getFloat64(A, !0), "LE_HEAP_LOAD_F64"),
                LE_HEAP_LOAD_I16 = _0((A) => HEAP_DATA_VIEW.getInt16(A, !0), "LE_HEAP_LOAD_I16"),
                LE_HEAP_LOAD_I32 = _0((A) => HEAP_DATA_VIEW.getInt32(A, !0), "LE_HEAP_LOAD_I32"),
                LE_HEAP_LOAD_U16 = _0((A) => HEAP_DATA_VIEW.getUint16(A, !0), "LE_HEAP_LOAD_U16"),
                LE_HEAP_LOAD_U32 = _0((A) => HEAP_DATA_VIEW.getUint32(A, !0), "LE_HEAP_LOAD_U32"),
                LE_HEAP_STORE_F32 = _0((A, Q) => HEAP_DATA_VIEW.setFloat32(A, Q, !0), "LE_HEAP_STORE_F32"),
                LE_HEAP_STORE_F64 = _0((A, Q) => HEAP_DATA_VIEW.setFloat64(A, Q, !0), "LE_HEAP_STORE_F64"),
                LE_HEAP_STORE_I16 = _0((A, Q) => HEAP_DATA_VIEW.setInt16(A, Q, !0), "LE_HEAP_STORE_I16"),
                LE_HEAP_STORE_I32 = _0((A, Q) => HEAP_DATA_VIEW.setInt32(A, Q, !0), "LE_HEAP_STORE_I32"),
                LE_HEAP_STORE_U16 = _0((A, Q) => HEAP_DATA_VIEW.setUint16(A, Q, !0), "LE_HEAP_STORE_U16"),
                LE_HEAP_STORE_U32 = _0((A, Q) => HEAP_DATA_VIEW.setUint32(A, Q, !0), "LE_HEAP_STORE_U32"),
                callRuntimeCallbacks = _0((A) => {
                    while (A.length > 0) A.shift()(Module)
                }, "callRuntimeCallbacks"),
                onPostRuns = [],
                addOnPostRun = _0((A) => onPostRuns.unshift(A), "addOnPostRun"),
                onPreRuns = [],
                addOnPreRun = _0((A) => onPreRuns.unshift(A), "addOnPreRun"),
                UTF8Decoder = typeof TextDecoder < "u" ? new TextDecoder : void 0,
                UTF8ArrayToString = _0((A, Q = 0, B = NaN) => {
                    var G = Q + B,
                        Z = Q;
                    while (A[Z] && !(Z >= G)) ++Z;
                    if (Z - Q > 16 && A.buffer && UTF8Decoder) return UTF8Decoder.decode(A.subarray(Q, Z));
                    var Y = "";
                    while (Q < Z) {
                        var J = A[Q++];
                        if (!(J & 128)) {
                            Y += String.fromCharCode(J);
                            continue
                        }
                        var X = A[Q++] & 63;
                        if ((J & 224) == 192) {
                            Y += String.fromCharCode((J & 31) << 6 | X);
                            continue
                        }
                        var I = A[Q++] & 63;
                        if ((J & 240) == 224) J = (J & 15) << 12 | X << 6 | I;
                        else J = (J & 7) << 18 | X << 12 | I << 6 | A[Q++] & 63;
                        if (J < 65536) Y += String.fromCharCode(J);
                        else {
                            var W = J - 65536;
                            Y += String.fromCharCode(55296 | W >> 10, 56320 | W & 1023)
                        }
                    }
                    return Y
                }, "UTF8ArrayToString"),
                getDylinkMetadata = _0((A) => {
                    var Q = 0,
                        B = 0;

                    function G() {
                        return A[Q++]
                    }
                    _0(G, "getU8");

                    function Z() {
                        var c = 0,
                            v = 1;
                        while (!0) {
                            var d = A[Q++];
                            if (c += (d & 127) * v, v *= 128, !(d & 128)) break
                        }
                        return c
                    }
                    _0(Z, "getLEB");

                    function Y() {
                        var c = Z();
                        return Q += c, UTF8ArrayToString(A, Q - c, c)
                    }
                    _0(Y, "getString");

                    function J(c, v) {
                        if (c) throw Error(v)
                    }
                    _0(J, "failIf");
                    var X = "dylink.0";
                    if (A instanceof WebAssembly.Module) {
                        var I = WebAssembly.Module.customSections(A, X);
                        if (I.length === 0) X = "dylink", I = WebAssembly.Module.customSections(A, X);
                        J(I.length === 0, "need dylink section"), A = new Uint8Array(I[0]), B = A.length
                    } else {
                        var W = new Uint32Array(new Uint8Array(A.subarray(0, 24)).buffer),
                            K = W[0] == 1836278016 || W[0] == 6386541;
                        J(!K, "need to see wasm magic number"), J(A[8] !== 0, "need the dylink section to be first"), Q = 9;
                        var V = Z();
                        B = Q + V, X = Y()
                    }
                    var H = {
                        neededDynlibs: [],
                        tlsExports: new Set,
                        weakImports: new Set
                    };
                    if (X == "dylink") {
                        H.memorySize = Z(), H.memoryAlign = Z(), H.tableSize = Z(), H.tableAlign = Z();
                        var D = Z();
                        for (var F = 0; F < D; ++F) {
                            var E = Y();
                            H.neededDynlibs.push(E)
                        }
                    } else {
                        J(X !== "dylink.0");
                        var z = 1,
                            $ = 2,
                            L = 3,
                            N = 4,
                            M = 256,
                            R = 3,
                            j = 1;
                        while (Q < B) {
                            var P = G(),
                                b = Z();
                            if (P === z) H.memorySize = Z(), H.memoryAlign = Z(), H.tableSize = Z(), H.tableAlign = Z();
                            else if (P === $) {
                                var D = Z();
                                for (var F = 0; F < D; ++F) E = Y(), H.neededDynlibs.push(E)
                            } else if (P === L) {
                                var S = Z();
                                while (S--) {
                                    var u = Y(),
                                        g = Z();
                                    if (g & M) H.tlsExports.add(u)
                                }
                            } else if (P === N) {
                                var S = Z();
                                while (S--) {
                                    var s = Y(),
                                        u = Y(),
                                        g = Z();
                                    if ((g & R) == j) H.weakImports.add(u)
                                }
                            } else Q += b
                        }
                    }
                    return H
                }, "getDylinkMetadata");

            function getValue(A, Q = "i8") {
                if (Q.endsWith("*")) Q = "*";
                switch (Q) {
                    case "i1":
                        return HEAP8[A];
                    case "i8":
                        return HEAP8[A];
                    case "i16":
                        return LE_HEAP_LOAD_I16((A >> 1) * 2);
                    case "i32":
                        return LE_HEAP_LOAD_I32((A >> 2) * 4);
                    case "i64":
                        return HEAP64[A >> 3];
                    case "float":
                        return LE_HEAP_LOAD_F32((A >> 2) * 4);
                    case "double":
                        return LE_HEAP_LOAD_F64((A >> 3) * 8);
                    case "*":
                        return LE_HEAP_LOAD_U32((A >> 2) * 4);
                    default:
                        abort(`invalid type for getValue: ${Q}`)
                }
            }
            _0(getValue, "getValue");
            var newDSO = _0((A, Q, B) => {
                    var G = {
                        refcount: 1 / 0,
                        name: A,
                        exports: B,
                        global: !0
                    };
                    if (LDSO.loadedLibsByName[A] = G, Q != null) LDSO.loadedLibsByHandle[Q] = G;
                    return G
                }, "newDSO"),
                LDSO = {
                    loadedLibsByName: {},
                    loadedLibsByHandle: {},
                    init() {
                        newDSO("__main__", 0, wasmImports)
                    }
                },
                ___heap_base = 78224,
                alignMemory = _0((A, Q) => Math.ceil(A / Q) * Q, "alignMemory"),
                getMemory = _0((A) => {
                    if (runtimeInitialized) return _calloc(A, 1);
                    var Q = ___heap_base,
                        B = Q + alignMemory(A, 16);
                    return ___heap_base = B, GOT.__heap_base.value = B, Q
                }, "getMemory"),
                isInternalSym = _0((A) => ["__cpp_exception", "__c_longjmp", "__wasm_apply_data_relocs", "__dso_handle", "__tls_size", "__tls_align", "__set_stack_limits", "_emscripten_tls_init", "__wasm_init_tls", "__wasm_call_ctors", "__start_em_asm", "__stop_em_asm", "__start_em_js", "__stop_em_js"].includes(A) || A.startsWith("__em_js__"), "isInternalSym"),
                uleb128Encode = _0((A, Q) => {
                    if (A < 128) Q.push(A);
                    else Q.push(A % 128 | 128, A >> 7)
                }, "uleb128Encode"),
                sigToWasmTypes = _0((A) => {
                    var Q = {
                            i: "i32",
                            j: "i64",
                            f: "f32",
                            d: "f64",
                            e: "externref",
                            p: "i32"
                        },
                        B = {
                            parameters: [],
                            results: A[0] == "v" ? [] : [Q[A[0]]]
                        };
                    for (var G = 1; G < A.length; ++G) B.parameters.push(Q[A[G]]);
                    return B
                }, "sigToWasmTypes"),
                generateFuncType = _0((A, Q) => {
                    var B = A.slice(0, 1),
                        G = A.slice(1),
                        Z = {
                            i: 127,
                            p: 127,
                            j: 126,
                            f: 125,
                            d: 124,
                            e: 111
                        };
                    Q.push(96), uleb128Encode(G.length, Q);
                    for (var Y = 0; Y < G.length; ++Y) Q.push(Z[G[Y]]);
                    if (B == "v") Q.push(0);
                    else Q.push(1, Z[B])
                }, "generateFuncType"),
                convertJsFunctionToWasm = _0((A, Q) => {
                    if (typeof WebAssembly.Function == "function") return new WebAssembly.Function(sigToWasmTypes(Q), A);
                    var B = [1];
                    generateFuncType(Q, B);
                    var G = [0, 97, 115, 109, 1, 0, 0, 0, 1];
                    uleb128Encode(B.length, G), G.push(...B), G.push(2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 102, 0, 0);
                    var Z = new WebAssembly.Module(new Uint8Array(G)),
                        Y = new WebAssembly.Instance(Z, {
                            e: {
                                f: A
                            }
                        }),
                        J = Y.exports.f;
                    return J
                }, "convertJsFunctionToWasm"),
                wasmTableMirror = [],
                wasmTable = new WebAssembly.Table({
                    initial: 31,
                    element: "anyfunc"
                }),
                getWasmTableEntry = _0((A) => {
                    var Q = wasmTableMirror[A];
                    if (!Q) {
                        if (A >= wasmTableMirror.length) wasmTableMirror.length = A + 1;
                        wasmTableMirror[A] = Q = wasmTable.get(A)
                    }
                    return Q
                }, "getWasmTableEntry"),
                updateTableMap = _0((A, Q) => {
                    if (functionsInTableMap)
                        for (var B = A; B < A + Q; B++) {
                            var G = getWasmTableEntry(B);
                            if (G) functionsInTableMap.set(G, B)
                        }
                }, "updateTableMap"),
                functionsInTableMap, getFunctionAddress = _0((A) => {
                    if (!functionsInTableMap) functionsInTableMap = new WeakMap, updateTableMap(0, wasmTable.length);
                    return functionsInTableMap.get(A) || 0
                }, "getFunctionAddress"),
                freeTableIndexes = [],
                getEmptyTableSlot = _0(() => {
                    if (freeTableIndexes.length) return freeTableIndexes.pop();
                    try {
                        wasmTable.grow(1)
                    } catch (A) {
                        if (!(A instanceof RangeError)) throw A;
                        throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH."
                    }
                    return wasmTable.length - 1
                }, "getEmptyTableSlot"),
                setWasmTableEntry = _0((A, Q) => {
                    wasmTable.set(A, Q), wasmTableMirror[A] = wasmTable.get(A)
                }, "setWasmTableEntry"),
                addFunction = _0((A, Q) => {
                    var B = getFunctionAddress(A);
                    if (B) return B;
                    var G = getEmptyTableSlot();
                    try {
                        setWasmTableEntry(G, A)
                    } catch (Y) {
                        if (!(Y instanceof TypeError)) throw Y;
                        var Z = convertJsFunctionToWasm(A, Q);
                        setWasmTableEntry(G, Z)
                    }
                    return functionsInTableMap.set(A, G), G
                }, "addFunction"),
                updateGOT = _0((A, Q) => {
                    for (var B in A) {
                        if (isInternalSym(B)) continue;
                        var G = A[B];
                        if (GOT[B] ||= new WebAssembly.Global({
                                value: "i32",
                                mutable: !0
                            }), Q || GOT[B].value == 0)
                            if (typeof G == "function") GOT[B].value = addFunction(G);
                            else if (typeof G == "number") GOT[B].value = G;
                        else err(`unhandled export type for '${B}': ${typeof G}`)
                    }
                }, "updateGOT"),
                relocateExports = _0((A, Q, B) => {
                    var G = {};
                    for (var Z in A) {
                        var Y = A[Z];
                        if (typeof Y == "object") Y = Y.value;
                        if (typeof Y == "number") Y += Q;
                        G[Z] = Y
                    }
                    return updateGOT(G, B), G
                }, "relocateExports"),
                isSymbolDefined = _0((A) => {
                    var Q = wasmImports[A];
                    if (!Q || Q.stub) return !1;
                    return !0
                }, "isSymbolDefined"),
                dynCall = _0((A, Q, B = []) => {
                    var G = getWasmTableEntry(Q)(...B);
                    return G
                }, "dynCall"),
                stackSave = _0(() => _emscripten_stack_get_current(), "stackSave"),
                stackRestore = _0((A) => __emscripten_stack_restore(A), "stackRestore"),
                createInvokeFunction = _0((A) => (Q, ...B) => {
                    var G = stackSave();
                    try {
                        return dynCall(A, Q, B)
                    } catch (Z) {
                        if (stackRestore(G), Z !== Z + 0) throw Z;
                        if (_setThrew(1, 0), A[0] == "j") return 0n
                    }
                }, "createInvokeFunction"),
                resolveGlobalSymbol = _0((A, Q = !1) => {
                    var B;
                    if (isSymbolDefined(A)) B = wasmImports[A];
                    else if (A.startsWith("invoke_")) B = wasmImports[A] = createInvokeFunction(A.split("_")[1]);
                    return {
                        sym: B,
                        name: A
                    }
                }, "resolveGlobalSymbol"),
                onPostCtors = [],
                addOnPostCtor = _0((A) => onPostCtors.unshift(A), "addOnPostCtor"),
                UTF8ToString = _0((A, Q) => A ? UTF8ArrayToString(HEAPU8, A, Q) : "", "UTF8ToString"),
                loadWebAssemblyModule = _0((binary, flags, libName, localScope, handle) => {
                    var metadata = getDylinkMetadata(binary);
                    currentModuleWeakSymbols = metadata.weakImports;

                    function loadModule() {
                        var memAlign = Math.pow(2, metadata.memoryAlign),
                            memoryBase = metadata.memorySize ? alignMemory(getMemory(metadata.memorySize + memAlign), memAlign) : 0,
                            tableBase = metadata.tableSize ? wasmTable.length : 0;
                        if (handle) HEAP8[handle + 8] = 1, LE_HEAP_STORE_U32((handle + 12 >> 2) * 4, memoryBase), LE_HEAP_STORE_I32((handle + 16 >> 2) * 4, metadata.memorySize), LE_HEAP_STORE_U32((handle + 20 >> 2) * 4, tableBase), LE_HEAP_STORE_I32((handle + 24 >> 2) * 4, metadata.tableSize);
                        if (metadata.tableSize) wasmTable.grow(metadata.tableSize);
                        var moduleExports;

                        function resolveSymbol(A) {
                            var Q = resolveGlobalSymbol(A).sym;
                            if (!Q && localScope) Q = localScope[A];
                            if (!Q) Q = moduleExports[A];
                            return Q
                        }
                        _0(resolveSymbol, "resolveSymbol");
                        var proxyHandler = {
                                get(A, Q) {
                                    switch (Q) {
                                        case "__memory_base":
                                            return memoryBase;
                                        case "__table_base":
                                            return tableBase
                                    }
                                    if (Q in wasmImports && !wasmImports[Q].stub) {
                                        var B = wasmImports[Q];
                                        return B
                                    }
                                    if (!(Q in A)) {
                                        var G;
                                        A[Q] = (...Z) => {
                                            return G ||= resolveSymbol(Q), G(...Z)
                                        }
                                    }
                                    return A[Q]
                                }
                            },
                            proxy = new Proxy({}, proxyHandler),
                            info = {
                                "GOT.mem": new Proxy({}, GOTHandler),
                                "GOT.func": new Proxy({}, GOTHandler),
                                env: proxy,
                                wasi_snapshot_preview1: proxy
                            };

                        function postInstantiation(module, instance) {
                            if (updateTableMap(tableBase, metadata.tableSize), moduleExports = relocateExports(instance.exports, memoryBase), !flags.allowUndefined) reportUndefinedSymbols();

                            function addEmAsm(addr, body) {
                                var args = [],
                                    arity = 0;
                                for (; arity < 16; arity++)
                                    if (body.indexOf("$" + arity) != -1) args.push("$" + arity);
                                    else break;
                                args = args.join(",");
                                var func = `(${args}) => { ${body} };`;
                                ASM_CONSTS[start] = eval(func)
                            }
                            if (_0(addEmAsm, "addEmAsm"), "__start_em_asm" in moduleExports) {
                                var {
                                    __start_em_asm: start,
                                    __stop_em_asm: stop
                                } = moduleExports;
                                while (start < stop) {
                                    var jsString = UTF8ToString(start);
                                    addEmAsm(start, jsString), start = HEAPU8.indexOf(0, start) + 1
                                }
                            }

                            function addEmJs(name, cSig, body) {
                                var jsArgs = [];
                                if (cSig = cSig.slice(1, -1), cSig != "void") {
                                    cSig = cSig.split(",");
                                    for (var i in cSig) {
                                        var jsArg = cSig[i].split(" ").pop();
                                        jsArgs.push(jsArg.replace("*", ""))
                                    }
                                }
                                var func = `(${jsArgs}) => ${body};`;
                                moduleExports[name] = eval(func)
                            }
                            _0(addEmJs, "addEmJs");
                            for (var name in moduleExports)
                                if (name.startsWith("__em_js__")) {
                                    var start = moduleExports[name],
                                        jsString = UTF8ToString(start),
                                        parts = jsString.split("<::>");
                                    addEmJs(name.replace("__em_js__", ""), parts[0], parts[1]), delete moduleExports[name]
                                } var applyRelocs = moduleExports.__wasm_apply_data_relocs;
                            if (applyRelocs)
                                if (runtimeInitialized) applyRelocs();
                                else __RELOC_FUNCS__.push(applyRelocs);
                            var init = moduleExports.__wasm_call_ctors;
                            if (init)
                                if (runtimeInitialized) init();
                                else addOnPostCtor(init);
                            return moduleExports
                        }
                        if (_0(postInstantiation, "postInstantiation"), flags.loadAsync) {
                            if (binary instanceof WebAssembly.Module) {
                                var instance = new WebAssembly.Instance(binary, info);
                                return Promise.resolve(postInstantiation(binary, instance))
                            }
                            return WebAssembly.instantiate(binary, info).then((A) => postInstantiation(A.module, A.instance))
                        }
                        var module = binary instanceof WebAssembly.Module ? binary : new WebAssembly.Module(binary),
                            instance = new WebAssembly.Instance(module, info);
                        return postInstantiation(module, instance)
                    }
                    if (_0(loadModule, "loadModule"), flags.loadAsync) return metadata.neededDynlibs.reduce((A, Q) => A.then(() => loadDynamicLibrary(Q, flags, localScope)), Promise.resolve()).then(loadModule);
                    return metadata.neededDynlibs.forEach((A) => loadDynamicLibrary(A, flags, localScope)), loadModule()
                }, "loadWebAssemblyModule"),
                mergeLibSymbols = _0((A, Q) => {
                    for (var [B, G] of Object.entries(A)) {
                        let Z = _0((J) => {
                            if (!isSymbolDefined(J)) wasmImports[J] = G
                        }, "setImport");
                        Z(B);
                        let Y = "__main_argc_argv";
                        if (B == "main") Z(Y);
                        if (B == Y) Z("main")
                    }
                }, "mergeLibSymbols"),
                asyncLoad = _0(async (A) => {
                    var Q = await readAsync(A);
                    return new Uint8Array(Q)
                }, "asyncLoad");

            function loadDynamicLibrary(A, Q = {
                global: !0,
                nodelete: !0
            }, B, G) {
                var Z = LDSO.loadedLibsByName[A];
                if (Z) {
                    if (!Q.global) {
                        if (B) Object.assign(B, Z.exports)
                    } else if (!Z.global) Z.global = !0, mergeLibSymbols(Z.exports, A);
                    if (Q.nodelete && Z.refcount !== 1 / 0) Z.refcount = 1 / 0;
                    if (Z.refcount++, G) LDSO.loadedLibsByHandle[G] = Z;
                    return Q.loadAsync ? Promise.resolve(!0) : !0
                }
                Z = newDSO(A, G, "loading"), Z.refcount = Q.nodelete ? 1 / 0 : 1, Z.global = Q.global;

                function Y() {
                    if (G) {
                        var I = LE_HEAP_LOAD_U32((G + 28 >> 2) * 4),
                            W = LE_HEAP_LOAD_U32((G + 32 >> 2) * 4);
                        if (I && W) {
                            var K = HEAP8.slice(I, I + W);
                            return Q.loadAsync ? Promise.resolve(K) : K
                        }
                    }
                    var V = locateFile(A);
                    if (Q.loadAsync) return asyncLoad(V);
                    if (!readBinary) throw Error(`${V}: file not found, and synchronous loading of external files is not available`);
                    return readBinary(V)
                }
                _0(Y, "loadLibData");

                function J() {
                    if (Q.loadAsync) return Y().then((I) => loadWebAssemblyModule(I, Q, A, B, G));
                    return loadWebAssemblyModule(Y(), Q, A, B, G)
                }
                _0(J, "getExports");

                function X(I) {
                    if (Z.global) mergeLibSymbols(I, A);
                    else if (B) Object.assign(B, I);
                    Z.exports = I
                }
                if (_0(X, "moduleLoaded"), Q.loadAsync) return J().then((I) => {
                    return X(I), !0
                });
                return X(J()), !0
            }
            _0(loadDynamicLibrary, "loadDynamicLibrary");
            var reportUndefinedSymbols = _0(() => {
                    for (var [A, Q] of Object.entries(GOT))
                        if (Q.value == 0) {
                            var B = resolveGlobalSymbol(A, !0).sym;
                            if (!B && !Q.required) continue;
                            if (typeof B == "function") Q.value = addFunction(B, B.sig);
                            else if (typeof B == "number") Q.value = B;
                            else throw Error(`bad export type for '${A}': ${typeof B}`)
                        }
                }, "reportUndefinedSymbols"),
                loadDylibs = _0(() => {
                    if (!dynamicLibraries.length) {
                        reportUndefinedSymbols();
                        return
                    }
                    addRunDependency("loadDylibs"), dynamicLibraries.reduce((A, Q) => A.then(() => loadDynamicLibrary(Q, {
                        loadAsync: !0,
                        global: !0,
                        nodelete: !0,
                        allowUndefined: !0
                    })), Promise.resolve()).then(() => {
                        reportUndefinedSymbols(), removeRunDependency("loadDylibs")
                    })
                }, "loadDylibs"),
                noExitRuntime = Module.noExitRuntime || !0;

            function setValue(A, Q, B = "i8") {
                if (B.endsWith("*")) B = "*";
                switch (B) {
                    case "i1":
                        HEAP8[A] = Q;
                        break;
                    case "i8":
                        HEAP8[A] = Q;
                        break;
                    case "i16":
                        LE_HEAP_STORE_I16((A >> 1) * 2, Q);
                        break;
                    case "i32":
                        LE_HEAP_STORE_I32((A >> 2) * 4, Q);
                        break;
                    case "i64":
                        HEAP64[A >> 3] = BigInt(Q);
                        break;
                    case "float":
                        LE_HEAP_STORE_F32((A >> 2) * 4, Q);
                        break;
                    case "double":
                        LE_HEAP_STORE_F64((A >> 3) * 8, Q);
                        break;
                    case "*":
                        LE_HEAP_STORE_U32((A >> 2) * 4, Q);
                        break;
                    default:
                        abort(`invalid type for setValue: ${B}`)
                }
            }
            _0(setValue, "setValue");
            var ___memory_base = new WebAssembly.Global({
                    value: "i32",
                    mutable: !1
                }, 1024),
                ___stack_pointer = new WebAssembly.Global({
                    value: "i32",
                    mutable: !0
                }, 78224),
                ___table_base = new WebAssembly.Global({
                    value: "i32",
                    mutable: !1
                }, 1),
                __abort_js = _0(() => abort(""), "__abort_js");
            __abort_js.sig = "v";
            var _emscripten_get_now = _0(() => performance.now(), "_emscripten_get_now");
            _emscripten_get_now.sig = "d";
            var _emscripten_date_now = _0(() => Date.now(), "_emscripten_date_now");
            _emscripten_date_now.sig = "d";
            var nowIsMonotonic = 1,
                checkWasiClock = _0((A) => A >= 0 && A <= 3, "checkWasiClock"),
                INT53_MAX = 9007199254740992,
                INT53_MIN = -9007199254740992,
                bigintToI53Checked = _0((A) => A < INT53_MIN || A > INT53_MAX ? NaN : Number(A), "bigintToI53Checked");

            function _clock_time_get(A, Q, B) {
                if (Q = bigintToI53Checked(Q), !checkWasiClock(A)) return 28;
                var G;
                if (A === 0) G = _emscripten_date_now();
                else if (nowIsMonotonic) G = _emscripten_get_now();
                else return 52;
                var Z = Math.round(G * 1000 * 1000);
                return HEAP64[B >> 3] = BigInt(Z), 0
            }
            _0(_clock_time_get, "_clock_time_get"), _clock_time_get.sig = "iijp";
            var getHeapMax = _0(() => 2147483648, "getHeapMax"),
                growMemory = _0((A) => {
                    var Q = wasmMemory.buffer,
                        B = (A - Q.byteLength + 65535) / 65536 | 0;
                    try {
                        return wasmMemory.grow(B), updateMemoryViews(), 1
                    } catch (G) {}
                }, "growMemory"),
                _emscripten_resize_heap = _0((A) => {
                    var Q = HEAPU8.length;
                    A >>>= 0;
                    var B = getHeapMax();
                    if (A > B) return !1;
                    for (var G = 1; G <= 4; G *= 2) {
                        var Z = Q * (1 + 0.2 / G);
                        Z = Math.min(Z, A + 100663296);
                        var Y = Math.min(B, alignMemory(Math.max(A, Z), 65536)),
                            J = growMemory(Y);
                        if (J) return !0
                    }
                    return !1
                }, "_emscripten_resize_heap");
            _emscripten_resize_heap.sig = "ip";
            var _fd_close = _0((A) => 52, "_fd_close");
            _fd_close.sig = "ii";

            function _fd_seek(A, Q, B, G) {
                return Q = bigintToI53Checked(Q), 70
            }
            _0(_fd_seek, "_fd_seek"), _fd_seek.sig = "iijip";
            var printCharBuffers = [null, [],
                    []
                ],
                printChar = _0((A, Q) => {
                    var B = printCharBuffers[A];
                    if (Q === 0 || Q === 10)(A === 1 ? out : err)(UTF8ArrayToString(B)), B.length = 0;
                    else B.push(Q)
                }, "printChar"),
                flush_NO_FILESYSTEM = _0(() => {
                    if (printCharBuffers[1].length) printChar(1, 10);
                    if (printCharBuffers[2].length) printChar(2, 10)
                }, "flush_NO_FILESYSTEM"),
                SYSCALLS = {
                    varargs: void 0,
                    getStr(A) {
                        var Q = UTF8ToString(A);
                        return Q
                    }
                },
                _fd_write = _0((A, Q, B, G) => {
                    var Z = 0;
                    for (var Y = 0; Y < B; Y++) {
                        var J = LE_HEAP_LOAD_U32((Q >> 2) * 4),
                            X = LE_HEAP_LOAD_U32((Q + 4 >> 2) * 4);
                        Q += 8;
                        for (var I = 0; I < X; I++) printChar(A, HEAPU8[J + I]);
                        Z += X
                    }
                    return LE_HEAP_STORE_U32((G >> 2) * 4, Z), 0
                }, "_fd_write");
            _fd_write.sig = "iippp";

            function _tree_sitter_log_callback(A, Q) {
                if (Module.currentLogCallback) {
                    let B = UTF8ToString(Q);
                    Module.currentLogCallback(B, A !== 0)
                }
            }
            _0(_tree_sitter_log_callback, "_tree_sitter_log_callback");

            function _tree_sitter_parse_callback(A, Q, B, G, Z) {
                let J = Module.currentParseCallback(Q, {
                    row: B,
                    column: G
                });
                if (typeof J === "string") setValue(Z, J.length, "i32"), stringToUTF16(J, A, 10240);
                else setValue(Z, 0, "i32")
            }
            _0(_tree_sitter_parse_callback, "_tree_sitter_parse_callback");

            function _tree_sitter_progress_callback(A, Q) {
                if (Module.currentProgressCallback) return Module.currentProgressCallback({
                    currentOffset: A,
                    hasError: Q
                });
                return !1
            }
            _0(_tree_sitter_progress_callback, "_tree_sitter_progress_callback");

            function _tree_sitter_query_progress_callback(A) {
                if (Module.currentQueryProgressCallback) return Module.currentQueryProgressCallback({
                    currentOffset: A
                });
                return !1
            }
            _0(_tree_sitter_query_progress_callback, "_tree_sitter_query_progress_callback");
            var runtimeKeepaliveCounter = 0,
                keepRuntimeAlive = _0(() => noExitRuntime || runtimeKeepaliveCounter > 0, "keepRuntimeAlive"),
                _proc_exit = _0((A) => {
                    if (EXITSTATUS = A, !keepRuntimeAlive()) Module.onExit?.(A), ABORT = !0;
                    quit_(A, new ExitStatus(A))
                }, "_proc_exit");
            _proc_exit.sig = "vi";
            var exitJS = _0((A, Q) => {
                    EXITSTATUS = A, _proc_exit(A)
                }, "exitJS"),
                handleException = _0((A) => {
                    if (A instanceof ExitStatus || A == "unwind") return EXITSTATUS;
                    quit_(1, A)
                }, "handleException"),
                lengthBytesUTF8 = _0((A) => {
                    var Q = 0;
                    for (var B = 0; B < A.length; ++B) {
                        var G = A.charCodeAt(B);
                        if (G <= 127) Q++;
                        else if (G <= 2047) Q += 2;
                        else if (G >= 55296 && G <= 57343) Q += 4, ++B;
                        else Q += 3
                    }
                    return Q
                }, "lengthBytesUTF8"),
                stringToUTF8Array = _0((A, Q, B, G) => {
                    if (!(G > 0)) return 0;
                    var Z = B,
                        Y = B + G - 1;
                    for (var J = 0; J < A.length; ++J) {
                        var X = A.charCodeAt(J);
                        if (X >= 55296 && X <= 57343) {
                            var I = A.charCodeAt(++J);
                            X = 65536 + ((X & 1023) << 10) | I & 1023
                        }
                        if (X <= 127) {
                            if (B >= Y) break;
                            Q[B++] = X
                        } else if (X <= 2047) {
                            if (B + 1 >= Y) break;
                            Q[B++] = 192 | X >> 6, Q[B++] = 128 | X & 63
                        } else if (X <= 65535) {
                            if (B + 2 >= Y) break;
                            Q[B++] = 224 | X >> 12, Q[B++] = 128 | X >> 6 & 63, Q[B++] = 128 | X & 63
                        } else {
                            if (B + 3 >= Y) break;
                            Q[B++] = 240 | X >> 18, Q[B++] = 128 | X >> 12 & 63, Q[B++] = 128 | X >> 6 & 63, Q[B++] = 128 | X & 63
                        }
                    }
                    return Q[B] = 0, B - Z
                }, "stringToUTF8Array"),
                stringToUTF8 = _0((A, Q, B) => stringToUTF8Array(A, HEAPU8, Q, B), "stringToUTF8"),
                stackAlloc = _0((A) => __emscripten_stack_alloc(A), "stackAlloc"),
                stringToUTF8OnStack = _0((A) => {
                    var Q = lengthBytesUTF8(A) + 1,
                        B = stackAlloc(Q);
                    return stringToUTF8(A, B, Q), B
                }, "stringToUTF8OnStack"),
                AsciiToString = _0((A) => {
                    var Q = "";
                    while (!0) {
                        var B = HEAPU8[A++];
                        if (!B) return Q;
                        Q += String.fromCharCode(B)
                    }
                }, "AsciiToString"),
                stringToUTF16 = _0((A, Q, B) => {
                    if (B ??= 2147483647, B < 2) return 0;
                    B -= 2;
                    var G = Q,
                        Z = B < A.length * 2 ? B / 2 : A.length;
                    for (var Y = 0; Y < Z; ++Y) {
                        var J = A.charCodeAt(Y);
                        LE_HEAP_STORE_I16((Q >> 1) * 2, J), Q += 2
                    }
                    return LE_HEAP_STORE_I16((Q >> 1) * 2, 0), Q - G
                }, "stringToUTF16"),
                wasmImports = {
                    __heap_base: ___heap_base,
                    __indirect_function_table: wasmTable,
                    __memory_base: ___memory_base,
                    __stack_pointer: ___stack_pointer,
                    __table_base: ___table_base,
                    _abort_js: __abort_js,
                    clock_time_get: _clock_time_get,
                    emscripten_resize_heap: _emscripten_resize_heap,
                    fd_close: _fd_close,
                    fd_seek: _fd_seek,
                    fd_write: _fd_write,
                    memory: wasmMemory,
                    tree_sitter_log_callback: _tree_sitter_log_callback,
                    tree_sitter_parse_callback: _tree_sitter_parse_callback,
                    tree_sitter_progress_callback: _tree_sitter_progress_callback,
                    tree_sitter_query_progress_callback: _tree_sitter_query_progress_callback
                },
                wasmExports = await createWasm(),
                ___wasm_call_ctors = wasmExports.__wasm_call_ctors,
                _malloc = Module._malloc = wasmExports.malloc,
                _calloc = Module._calloc = wasmExports.calloc,
                _realloc = Module._realloc = wasmExports.realloc,
                _free = Module._free = wasmExports.free,
                _memcmp = Module._memcmp = wasmExports.memcmp,
                _ts_language_symbol_count = Module._ts_language_symbol_count = wasmExports.ts_language_symbol_count,
                _ts_language_state_count = Module._ts_language_state_count = wasmExports.ts_language_state_count,
                _ts_language_version = Module._ts_language_version = wasmExports.ts_language_version,
                _ts_language_abi_version = Module._ts_language_abi_version = wasmExports.ts_language_abi_version,
                _ts_language_metadata = Module._ts_language_metadata = wasmExports.ts_language_metadata,
                _ts_language_name = Module._ts_language_name = wasmExports.ts_language_name,
                _ts_language_field_count = Module._ts_language_field_count = wasmExports.ts_language_field_count,
                _ts_language_next_state = Module._ts_language_next_state = wasmExports.ts_language_next_state,
                _ts_language_symbol_name = Module._ts_language_symbol_name = wasmExports.ts_language_symbol_name,
                _ts_language_symbol_for_name = Module._ts_language_symbol_for_name = wasmExports.ts_language_symbol_for_name,
                _strncmp = Module._strncmp = wasmExports.strncmp,
                _ts_language_symbol_type = Module._ts_language_symbol_type = wasmExports.ts_language_symbol_type,
                _ts_language_field_name_for_id = Module._ts_language_field_name_for_id = wasmExports.ts_language_field_name_for_id,
                _ts_lookahead_iterator_new = Module._ts_lookahead_iterator_new = wasmExports.ts_lookahead_iterator_new,
                _ts_lookahead_iterator_delete = Module._ts_lookahead_iterator_delete = wasmExports.ts_lookahead_iterator_delete,
                _ts_lookahead_iterator_reset_state = Module._ts_lookahead_iterator_reset_state = wasmExports.ts_lookahead_iterator_reset_state,
                _ts_lookahead_iterator_reset = Module._ts_lookahead_iterator_reset = wasmExports.ts_lookahead_iterator_reset,
                _ts_lookahead_iterator_next = Module._ts_lookahead_iterator_next = wasmExports.ts_lookahead_iterator_next,
                _ts_lookahead_iterator_current_symbol = Module._ts_lookahead_iterator_current_symbol = wasmExports.ts_lookahead_iterator_current_symbol,
                _ts_parser_delete = Module._ts_parser_delete = wasmExports.ts_parser_delete,
                _ts_parser_reset = Module._ts_parser_reset = wasmExports.ts_parser_reset,
                _ts_parser_set_language = Module._ts_parser_set_language = wasmExports.ts_parser_set_language,
                _ts_parser_timeout_micros = Module._ts_parser_timeout_micros = wasmExports.ts_parser_timeout_micros,
                _ts_parser_set_timeout_micros = Module._ts_parser_set_timeout_micros = wasmExports.ts_parser_set_timeout_micros,
                _ts_parser_set_included_ranges = Module._ts_parser_set_included_ranges = wasmExports.ts_parser_set_included_ranges,
                _ts_query_new = Module._ts_query_new = wasmExports.ts_query_new,
                _ts_query_delete = Module._ts_query_delete = wasmExports.ts_query_delete,
                _iswspace = Module._iswspace = wasmExports.iswspace,
                _iswalnum = Module._iswalnum = wasmExports.iswalnum,
                _ts_query_pattern_count = Module._ts_query_pattern_count = wasmExports.ts_query_pattern_count,
                _ts_query_capture_count = Module._ts_query_capture_count = wasmExports.ts_query_capture_count,
                _ts_query_string_count = Module._ts_query_string_count = wasmExports.ts_query_string_count,
                _ts_query_capture_name_for_id = Module._ts_query_capture_name_for_id = wasmExports.ts_query_capture_name_for_id,
                _ts_query_capture_quantifier_for_id = Module._ts_query_capture_quantifier_for_id = wasmExports.ts_query_capture_quantifier_for_id,
                _ts_query_string_value_for_id = Module._ts_query_string_value_for_id = wasmExports.ts_query_string_value_for_id,
                _ts_query_predicates_for_pattern = Module._ts_query_predicates_for_pattern = wasmExports.ts_query_predicates_for_pattern,
                _ts_query_start_byte_for_pattern = Module._ts_query_start_byte_for_pattern = wasmExports.ts_query_start_byte_for_pattern,
                _ts_query_end_byte_for_pattern = Module._ts_query_end_byte_for_pattern = wasmExports.ts_query_end_byte_for_pattern,
                _ts_query_is_pattern_rooted = Module._ts_query_is_pattern_rooted = wasmExports.ts_query_is_pattern_rooted,
                _ts_query_is_pattern_non_local = Module._ts_query_is_pattern_non_local = wasmExports.ts_query_is_pattern_non_local,
                _ts_query_is_pattern_guaranteed_at_step = Module._ts_query_is_pattern_guaranteed_at_step = wasmExports.ts_query_is_pattern_guaranteed_at_step,
                _ts_query_disable_capture = Module._ts_query_disable_capture = wasmExports.ts_query_disable_capture,
                _ts_query_disable_pattern = Module._ts_query_disable_pattern = wasmExports.ts_query_disable_pattern,
                _ts_tree_copy = Module._ts_tree_copy = wasmExports.ts_tree_copy,
                _ts_tree_delete = Module._ts_tree_delete = wasmExports.ts_tree_delete,
                _ts_init = Module._ts_init = wasmExports.ts_init,
                _ts_parser_new_wasm = Module._ts_parser_new_wasm = wasmExports.ts_parser_new_wasm,
                _ts_parser_enable_logger_wasm = Module._ts_parser_enable_logger_wasm = wasmExports.ts_parser_enable_logger_wasm,
                _ts_parser_parse_wasm = Module._ts_parser_parse_wasm = wasmExports.ts_parser_parse_wasm,
                _ts_parser_included_ranges_wasm = Module._ts_parser_included_ranges_wasm = wasmExports.ts_parser_included_ranges_wasm,
                _ts_language_type_is_named_wasm = Module._ts_language_type_is_named_wasm = wasmExports.ts_language_type_is_named_wasm,
                _ts_language_type_is_visible_wasm = Module._ts_language_type_is_visible_wasm = wasmExports.ts_language_type_is_visible_wasm,
                _ts_language_supertypes_wasm = Module._ts_language_supertypes_wasm = wasmExports.ts_language_supertypes_wasm,
                _ts_language_subtypes_wasm = Module._ts_language_subtypes_wasm = wasmExports.ts_language_subtypes_wasm,
                _ts_tree_root_node_wasm = Module._ts_tree_root_node_wasm = wasmExports.ts_tree_root_node_wasm,
                _ts_tree_root_node_with_offset_wasm = Module._ts_tree_root_node_with_offset_wasm = wasmExports.ts_tree_root_node_with_offset_wasm,
                _ts_tree_edit_wasm = Module._ts_tree_edit_wasm = wasmExports.ts_tree_edit_wasm,
                _ts_tree_included_ranges_wasm = Module._ts_tree_included_ranges_wasm = wasmExports.ts_tree_included_ranges_wasm,
                _ts_tree_get_changed_ranges_wasm = Module._ts_tree_get_changed_ranges_wasm = wasmExports.ts_tree_get_changed_ranges_wasm,
                _ts_tree_cursor_new_wasm = Module._ts_tree_cursor_new_wasm = wasmExports.ts_tree_cursor_new_wasm,
                _ts_tree_cursor_copy_wasm = Module._ts_tree_cursor_copy_wasm = wasmExports.ts_tree_cursor_copy_wasm,
                _ts_tree_cursor_delete_wasm = Module._ts_tree_cursor_delete_wasm = wasmExports.ts_tree_cursor_delete_wasm,
                _ts_tree_cursor_reset_wasm = Module._ts_tree_cursor_reset_wasm = wasmExports.ts_tree_cursor_reset_wasm,
                _ts_tree_cursor_reset_to_wasm = Module._ts_tree_cursor_reset_to_wasm = wasmExports.ts_tree_cursor_reset_to_wasm,
                _ts_tree_cursor_goto_first_child_wasm = Module._ts_tree_cursor_goto_first_child_wasm = wasmExports.ts_tree_cursor_goto_first_child_wasm,
                _ts_tree_cursor_goto_last_child_wasm = Module._ts_tree_cursor_goto_last_child_wasm = wasmExports.ts_tree_cursor_goto_last_child_wasm,
                _ts_tree_cursor_goto_first_child_for_index_wasm = Module._ts_tree_cursor_goto_first_child_for_index_wasm = wasmExports.ts_tree_cursor_goto_first_child_for_index_wasm,
                _ts_tree_cursor_goto_first_child_for_position_wasm = Module._ts_tree_cursor_goto_first_child_for_position_wasm = wasmExports.ts_tree_cursor_goto_first_child_for_position_wasm,
                _ts_tree_cursor_goto_next_sibling_wasm = Module._ts_tree_cursor_goto_next_sibling_wasm = wasmExports.ts_tree_cursor_goto_next_sibling_wasm,
                _ts_tree_cursor_goto_previous_sibling_wasm = Module._ts_tree_cursor_goto_previous_sibling_wasm = wasmExports.ts_tree_cursor_goto_previous_sibling_wasm,
                _ts_tree_cursor_goto_descendant_wasm = Module._ts_tree_cursor_goto_descendant_wasm = wasmExports.ts_tree_cursor_goto_descendant_wasm,
                _ts_tree_cursor_goto_parent_wasm = Module._ts_tree_cursor_goto_parent_wasm = wasmExports.ts_tree_cursor_goto_parent_wasm,
                _ts_tree_cursor_current_node_type_id_wasm = Module._ts_tree_cursor_current_node_type_id_wasm = wasmExports.ts_tree_cursor_current_node_type_id_wasm,
                _ts_tree_cursor_current_node_state_id_wasm = Module._ts_tree_cursor_current_node_state_id_wasm = wasmExports.ts_tree_cursor_current_node_state_id_wasm,
                _ts_tree_cursor_current_node_is_named_wasm = Module._ts_tree_cursor_current_node_is_named_wasm = wasmExports.ts_tree_cursor_current_node_is_named_wasm,
                _ts_tree_cursor_current_node_is_missing_wasm = Module._ts_tree_cursor_current_node_is_missing_wasm = wasmExports.ts_tree_cursor_current_node_is_missing_wasm,
                _ts_tree_cursor_current_node_id_wasm = Module._ts_tree_cursor_current_node_id_wasm = wasmExports.ts_tree_cursor_current_node_id_wasm,
                _ts_tree_cursor_start_position_wasm = Module._ts_tree_cursor_start_position_wasm = wasmExports.ts_tree_cursor_start_position_wasm,
                _ts_tree_cursor_end_position_wasm = Module._ts_tree_cursor_end_position_wasm = wasmExports.ts_tree_cursor_end_position_wasm,
                _ts_tree_cursor_start_index_wasm = Module._ts_tree_cursor_start_index_wasm = wasmExports.ts_tree_cursor_start_index_wasm,
                _ts_tree_cursor_end_index_wasm = Module._ts_tree_cursor_end_index_wasm = wasmExports.ts_tree_cursor_end_index_wasm,
                _ts_tree_cursor_current_field_id_wasm = Module._ts_tree_cursor_current_field_id_wasm = wasmExports.ts_tree_cursor_current_field_id_wasm,
                _ts_tree_cursor_current_depth_wasm = Module._ts_tree_cursor_current_depth_wasm = wasmExports.ts_tree_cursor_current_depth_wasm,
                _ts_tree_cursor_current_descendant_index_wasm = Module._ts_tree_cursor_current_descendant_index_wasm = wasmExports.ts_tree_cursor_current_descendant_index_wasm,
                _ts_tree_cursor_current_node_wasm = Module._ts_tree_cursor_current_node_wasm = wasmExports.ts_tree_cursor_current_node_wasm,
                _ts_node_symbol_wasm = Module._ts_node_symbol_wasm = wasmExports.ts_node_symbol_wasm,
                _ts_node_field_name_for_child_wasm = Module._ts_node_field_name_for_child_wasm = wasmExports.ts_node_field_name_for_child_wasm,
                _ts_node_field_name_for_named_child_wasm = Module._ts_node_field_name_for_named_child_wasm = wasmExports.ts_node_field_name_for_named_child_wasm,
                _ts_node_children_by_field_id_wasm = Module._ts_node_children_by_field_id_wasm = wasmExports.ts_node_children_by_field_id_wasm,
                _ts_node_first_child_for_byte_wasm = Module._ts_node_first_child_for_byte_wasm = wasmExports.ts_node_first_child_for_byte_wasm,
                _ts_node_first_named_child_for_byte_wasm = Module._ts_node_first_named_child_for_byte_wasm = wasmExports.ts_node_first_named_child_for_byte_wasm,
                _ts_node_grammar_symbol_wasm = Module._ts_node_grammar_symbol_wasm = wasmExports.ts_node_grammar_symbol_wasm,
                _ts_node_child_count_wasm = Module._ts_node_child_count_wasm = wasmExports.ts_node_child_count_wasm,
                _ts_node_named_child_count_wasm = Module._ts_node_named_child_count_wasm = wasmExports.ts_node_named_child_count_wasm,
                _ts_node_child_wasm = Module._ts_node_child_wasm = wasmExports.ts_node_child_wasm,
                _ts_node_named_child_wasm = Module._ts_node_named_child_wasm = wasmExports.ts_node_named_child_wasm,
                _ts_node_child_by_field_id_wasm = Module._ts_node_child_by_field_id_wasm = wasmExports.ts_node_child_by_field_id_wasm,
                _ts_node_next_sibling_wasm = Module._ts_node_next_sibling_wasm = wasmExports.ts_node_next_sibling_wasm,
                _ts_node_prev_sibling_wasm = Module._ts_node_prev_sibling_wasm = wasmExports.ts_node_prev_sibling_wasm,
                _ts_node_next_named_sibling_wasm = Module._ts_node_next_named_sibling_wasm = wasmExports.ts_node_next_named_sibling_wasm,
                _ts_node_prev_named_sibling_wasm = Module._ts_node_prev_named_sibling_wasm = wasmExports.ts_node_prev_named_sibling_wasm,
                _ts_node_descendant_count_wasm = Module._ts_node_descendant_count_wasm = wasmExports.ts_node_descendant_count_wasm,
                _ts_node_parent_wasm = Module._ts_node_parent_wasm = wasmExports.ts_node_parent_wasm,
                _ts_node_child_with_descendant_wasm = Module._ts_node_child_with_descendant_wasm = wasmExports.ts_node_child_with_descendant_wasm,
                _ts_node_descendant_for_index_wasm = Module._ts_node_descendant_for_index_wasm = wasmExports.ts_node_descendant_for_index_wasm,
                _ts_node_named_descendant_for_index_wasm = Module._ts_node_named_descendant_for_index_wasm = wasmExports.ts_node_named_descendant_for_index_wasm,
                _ts_node_descendant_for_position_wasm = Module._ts_node_descendant_for_position_wasm = wasmExports.ts_node_descendant_for_position_wasm,
                _ts_node_named_descendant_for_position_wasm = Module._ts_node_named_descendant_for_position_wasm = wasmExports.ts_node_named_descendant_for_position_wasm,
                _ts_node_start_point_wasm = Module._ts_node_start_point_wasm = wasmExports.ts_node_start_point_wasm,
                _ts_node_end_point_wasm = Module._ts_node_end_point_wasm = wasmExports.ts_node_end_point_wasm,
                _ts_node_start_index_wasm = Module._ts_node_start_index_wasm = wasmExports.ts_node_start_index_wasm,
                _ts_node_end_index_wasm = Module._ts_node_end_index_wasm = wasmExports.ts_node_end_index_wasm,
                _ts_node_to_string_wasm = Module._ts_node_to_string_wasm = wasmExports.ts_node_to_string_wasm,
                _ts_node_children_wasm = Module._ts_node_children_wasm = wasmExports.ts_node_children_wasm,
                _ts_node_named_children_wasm = Module._ts_node_named_children_wasm = wasmExports.ts_node_named_children_wasm,
                _ts_node_descendants_of_type_wasm = Module._ts_node_descendants_of_type_wasm = wasmExports.ts_node_descendants_of_type_wasm,
                _ts_node_is_named_wasm = Module._ts_node_is_named_wasm = wasmExports.ts_node_is_named_wasm,
                _ts_node_has_changes_wasm = Module._ts_node_has_changes_wasm = wasmExports.ts_node_has_changes_wasm,
                _ts_node_has_error_wasm = Module._ts_node_has_error_wasm = wasmExports.ts_node_has_error_wasm,
                _ts_node_is_error_wasm = Module._ts_node_is_error_wasm = wasmExports.ts_node_is_error_wasm,
                _ts_node_is_missing_wasm = Module._ts_node_is_missing_wasm = wasmExports.ts_node_is_missing_wasm,
                _ts_node_is_extra_wasm = Module._ts_node_is_extra_wasm = wasmExports.ts_node_is_extra_wasm,
                _ts_node_parse_state_wasm = Module._ts_node_parse_state_wasm = wasmExports.ts_node_parse_state_wasm,
                _ts_node_next_parse_state_wasm = Module._ts_node_next_parse_state_wasm = wasmExports.ts_node_next_parse_state_wasm,
                _ts_query_matches_wasm = Module._ts_query_matches_wasm = wasmExports.ts_query_matches_wasm,
                _ts_query_captures_wasm = Module._ts_query_captures_wasm = wasmExports.ts_query_captures_wasm,
                _memset = Module._memset = wasmExports.memset,
                _memcpy = Module._memcpy = wasmExports.memcpy,
                _memmove = Module._memmove = wasmExports.memmove,
                _iswalpha = Module._iswalpha = wasmExports.iswalpha,
                _iswblank = Module._iswblank = wasmExports.iswblank,
                _iswdigit = Module._iswdigit = wasmExports.iswdigit,
                _iswlower = Module._iswlower = wasmExports.iswlower,
                _iswupper = Module._iswupper = wasmExports.iswupper,
                _iswxdigit = Module._iswxdigit = wasmExports.iswxdigit,
                _memchr = Module._memchr = wasmExports.memchr,
                _strlen = Module._strlen = wasmExports.strlen,
                _strcmp = Module._strcmp = wasmExports.strcmp,
                _strncat = Module._strncat = wasmExports.strncat,
                _strncpy = Module._strncpy = wasmExports.strncpy,
                _towlower = Module._towlower = wasmExports.towlower,
                _towupper = Module._towupper = wasmExports.towupper,
                _setThrew = wasmExports.setThrew,
                __emscripten_stack_restore = wasmExports._emscripten_stack_restore,
                __emscripten_stack_alloc = wasmExports._emscripten_stack_alloc,
                _emscripten_stack_get_current = wasmExports.emscripten_stack_get_current,
                ___wasm_apply_data_relocs = wasmExports.__wasm_apply_data_relocs;
            Module.setValue = setValue, Module.getValue = getValue, Module.UTF8ToString = UTF8ToString, Module.stringToUTF8 = stringToUTF8, Module.lengthBytesUTF8 = lengthBytesUTF8, Module.AsciiToString = AsciiToString, Module.stringToUTF16 = stringToUTF16, Module.loadWebAssemblyModule = loadWebAssemblyModule;

            function callMain(A = []) {
                var Q = resolveGlobalSymbol("main").sym;
                if (!Q) return;
                A.unshift(thisProgram);
                var B = A.length,
                    G = stackAlloc((B + 1) * 4),
                    Z = G;
                A.forEach((J) => {
                    LE_HEAP_STORE_U32((Z >> 2) * 4, stringToUTF8OnStack(J)), Z += 4
                }), LE_HEAP_STORE_U32((Z >> 2) * 4, 0);
                try {
                    var Y = Q(B, G);
                    return exitJS(Y, !0), Y
                } catch (J) {
                    return handleException(J)
                }
            }
            _0(callMain, "callMain");

            function run(A = arguments_) {
                if (runDependencies > 0) {
                    dependenciesFulfilled = run;
                    return
                }
                if (preRun(), runDependencies > 0) {
                    dependenciesFulfilled = run;
                    return
                }

                function Q() {
                    if (Module.calledRun = !0, ABORT) return;
                    initRuntime(), preMain(), readyPromiseResolve(Module), Module.onRuntimeInitialized?.();
                    var B = Module.noInitialRun;
                    if (!B) callMain(A);
                    postRun()
                }
                if (_0(Q, "doRun"), Module.setStatus) Module.setStatus("Running..."), setTimeout(() => {
                    setTimeout(() => Module.setStatus(""), 1), Q()
                }, 1);
                else Q()
            }
            if (_0(run, "run"), Module.preInit) {
                if (typeof Module.preInit == "function") Module.preInit = [Module.preInit];
                while (Module.preInit.length > 0) Module.preInit.pop()()
            }
            return run(), moduleRtn = readyPromise, moduleRtn
        }
    })(), Wm5 = Im5;
    _0(Wk2, "initializeBinding");
    _0(Kk2, "checkModule");
    tyA = class {
        static {
            _0(this, "Parser")
        } [0] = 0;
        [1] = 0;
        logCallback = null;
        language = null;
        static async init(A) {
            ev2(await Wk2(A)), i2 = U1._ts_init(), QE0 = U1.getValue(i2, "i32"), BE0 = U1.getValue(i2 + K9, "i32")
        }
        constructor() {
            this.initialize()
        }
        initialize() {
            if (!Kk2()) throw Error("cannot construct a Parser before calling `init()`");
            U1._ts_parser_new_wasm(), this[0] = U1.getValue(i2, "i32"), this[1] = U1.getValue(i2 + K9, "i32")
        }
        delete() {
            U1._ts_parser_delete(this[0]), U1._free(this[1]), this[0] = 0, this[1] = 0
        }
        setLanguage(A) {
            let Q;
            if (!A) Q = 0, this.language = null;
            else if (A.constructor === vX1) {
                Q = A[0];
                let B = U1._ts_language_version(Q);
                if (B < BE0 || QE0 < B) throw Error(`Incompatible language version ${B}. Compatibility range ${BE0} through ${QE0}.`);
                this.language = A
            } else throw Error("Argument must be a Language");
            return U1._ts_parser_set_language(this[0], Q), this
        }
        parse(A, Q, B) {
            if (typeof A === "string") U1.currentParseCallback = (X) => A.slice(X);
            else if (typeof A === "function") U1.currentParseCallback = A;
            else throw Error("Argument must be a string or a function");
            if (B?.progressCallback) U1.currentProgressCallback = B.progressCallback;
            else U1.currentProgressCallback = null;
            if (this.logCallback) U1.currentLogCallback = this.logCallback, U1._ts_parser_enable_logger_wasm(this[0], 1);
            else U1.currentLogCallback = null, U1._ts_parser_enable_logger_wasm(this[0], 0);
            let G = 0,
                Z = 0;
            if (B?.includedRanges) {
                G = B.includedRanges.length, Z = U1._calloc(G, syA);
                let X = Z;
                for (let I = 0; I < G; I++) Ak2(X, B.includedRanges[I]), X += syA
            }
            let Y = U1._ts_parser_parse_wasm(this[0], this[1], Q ? Q[0] : 0, Z, G);
            if (!Y) return U1.currentParseCallback = null, U1.currentLogCallback = null, U1.currentProgressCallback = null, null;
            if (!this.language) throw Error("Parser must have a language to parse");
            let J = new Am5(fr, Y, this.language, U1.currentParseCallback);
            return U1.currentParseCallback = null, U1.currentLogCallback = null, U1.currentProgressCallback = null, J
        }
        reset() {
            U1._ts_parser_reset(this[0])
        }
        getIncludedRanges() {
            U1._ts_parser_included_ranges_wasm(this[0]);
            let A = U1.getValue(i2, "i32"),
                Q = U1.getValue(i2 + K9, "i32"),
                B = Array(A);
            if (A > 0) {
                let G = Q;
                for (let Z = 0; Z < A; Z++) B[Z] = yX1(G), G += syA;
                U1._free(Q)
            }
            return B
        }
        getTimeoutMicros() {
            return U1._ts_parser_timeout_micros(this[0])
        }
        setTimeoutMicros(A) {
            U1._ts_parser_set_timeout_micros(this[0], 0, A)
        }
        setLogger(A) {
            if (!A) this.logCallback = null;
            else if (typeof A !== "function") throw Error("Logger callback must be a function");
            else this.logCallback = A;
            return this
        }
        getLogger() {
            return this.logCallback
        }
    }
});
