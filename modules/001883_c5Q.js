var c5Q = U((p5Q) => {
    var {
        _optionalChain: cc
    } = CQ();
    Object.defineProperty(p5Q, "__esModule", {
        value: !0
    });
    var RCA = CQ(),
        d5Q = zU(),
        TC4 = pc(),
        PC4 = ["aggregate", "bulkWrite", "countDocuments", "createIndex", "createIndexes", "deleteMany", "deleteOne", "distinct", "drop", "dropIndex", "dropIndexes", "estimatedDocumentCount", "find", "findOne", "findOneAndDelete", "findOneAndReplace", "findOneAndUpdate", "indexes", "indexExists", "indexInformation", "initializeOrderedBulkOp", "insertMany", "insertOne", "isCapped", "mapReduce", "options", "parallelCollectionScan", "rename", "replaceOne", "stats", "updateMany", "updateOne"],
        SC4 = {
            bulkWrite: ["operations"],
            countDocuments: ["query"],
            createIndex: ["fieldOrSpec"],
            createIndexes: ["indexSpecs"],
            deleteMany: ["filter"],
            deleteOne: ["filter"],
            distinct: ["key", "query"],
            dropIndex: ["indexName"],
            find: ["query"],
            findOne: ["query"],
            findOneAndDelete: ["filter"],
            findOneAndReplace: ["filter", "replacement"],
            findOneAndUpdate: ["filter", "update"],
            indexExists: ["indexes"],
            insertMany: ["docs"],
            insertOne: ["doc"],
            mapReduce: ["map", "reduce"],
            rename: ["newName"],
            replaceOne: ["filter", "doc"],
            updateMany: ["filter", "update"],
            updateOne: ["filter", "update"]
        };

    function xC4(A) {
        return A && typeof A === "object" && A.once && typeof A.once === "function"
    }
    class WpA {
        static __initStatic() {
            this.id = "Mongo"
        }
        constructor(A = {}) {
            this.name = WpA.id, this._operations = Array.isArray(A.operations) ? A.operations : PC4, this._describeOperations = "describeOperations" in A ? A.describeOperations : !0, this._useMongoose = !!A.useMongoose
        }
        loadDependency() {
            let A = this._useMongoose ? "mongoose" : "mongodb";
            return this._module = this._module || RCA.loadModule(A)
        }
        setupOnce(A, Q) {
            if (TC4.shouldDisableAutoInstrumentation(Q)) {
                d5Q.DEBUG_BUILD && RCA.logger.log("Mongo Integration is skipped because of instrumenter configuration.");
                return
            }
            let B = this.loadDependency();
            if (!B) {
                let G = this._useMongoose ? "mongoose" : "mongodb";
                d5Q.DEBUG_BUILD && RCA.logger.error(`Mongo Integration was unable to require \`${G}\` package.`);
                return
            }
            this._instrumentOperations(B.Collection, this._operations, Q)
        }
        _instrumentOperations(A, Q, B) {
            Q.forEach((G) => this._patchOperation(A, G, B))
        }
        _patchOperation(A, Q, B) {
            if (!(Q in A.prototype)) return;
            let G = this._getSpanContextFromOperationArguments.bind(this);
            RCA.fill(A.prototype, Q, function(Z) {
                return function(...Y) {
                    let J = Y[Y.length - 1],
                        X = B(),
                        I = X.getScope(),
                        W = X.getClient(),
                        K = I.getSpan(),
                        V = cc([W, "optionalAccess", (D) => D.getOptions, "call", (D) => D(), "access", (D) => D.sendDefaultPii]);
                    if (typeof J !== "function" || Q === "mapReduce" && Y.length === 2) {
                        let D = cc([K, "optionalAccess", (E) => E.startChild, "call", (E) => E(G(this, Q, Y, V))]),
                            F = Z.call(this, ...Y);
                        if (RCA.isThenable(F)) return F.then((E) => {
                            return cc([D, "optionalAccess", (z) => z.end, "call", (z) => z()]), E
                        });
                        else if (xC4(F)) {
                            let E = F;
                            try {
                                E.once("close", () => {
                                    cc([D, "optionalAccess", (z) => z.end, "call", (z) => z()])
                                })
                            } catch (z) {
                                cc([D, "optionalAccess", ($) => $.end, "call", ($) => $()])
                            }
                            return E
                        } else return cc([D, "optionalAccess", (E) => E.end, "call", (E) => E()]), F
                    }
                    let H = cc([K, "optionalAccess", (D) => D.startChild, "call", (D) => D(G(this, Q, Y.slice(0, -1)))]);
                    return Z.call(this, ...Y.slice(0, -1), function(D, F) {
                        cc([H, "optionalAccess", (E) => E.end, "call", (E) => E()]), J(D, F)
                    })
                }
            })
        }
        _getSpanContextFromOperationArguments(A, Q, B, G = !1) {
            let Z = {
                    "db.system": "mongodb",
                    "db.name": A.dbName,
                    "db.operation": Q,
                    "db.mongodb.collection": A.collectionName
                },
                Y = {
                    op: "db",
                    origin: "auto.db.mongo",
                    description: Q,
                    data: Z
                },
                J = SC4[Q],
                X = Array.isArray(this._describeOperations) ? this._describeOperations.includes(Q) : this._describeOperations;
            if (!J || !X || !G) return Y;
            try {
                if (Q === "mapReduce") {
                    let [I, W] = B;
                    Z[J[0]] = typeof I === "string" ? I : I.name || "<anonymous>", Z[J[1]] = typeof W === "string" ? W : W.name || "<anonymous>"
                } else
                    for (let I = 0; I < J.length; I++) Z[`db.mongodb.${J[I]}`] = JSON.stringify(B[I])
            } catch (I) {}
            return Y
        }
    }
    WpA.__initStatic();
    p5Q.Mongo = WpA
});
