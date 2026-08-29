"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const lexer_1 = require("./lexer");
const parser_1 = require("./parser");
const semantic_1 = require("./semantic");
const codegen_1 = require("./codegen");
const fs = __importStar(require("fs"));
const dslCode = `
Entidad Producto {
  precio: Flotante [min: 0]
}
`;
function compile() {
    const tokens = (0, lexer_1.tokenize)(dslCode);
    const parser = new parser_1.Parser(tokens);
    const ast = parser.parse();
    const ir = (0, semantic_1.analyzeAndLower)(ast);
    const outputs = (0, codegen_1.generateCode)(ir);
    for (const out of outputs) {
        fs.writeFileSync(out.modelFile, out.modelCode);
        fs.writeFileSync(out.specFile, out.specCode);
        console.log(`✓ Generado: ${out.modelFile}`);
        console.log(`✓ Generado: ${out.specFile}`);
    }
}
compile();
