"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenize = tokenize;
function tokenize(input) {
    const tokens = [];
    const src = input.trim();
    let cursor = 0;
    let line = 1;
    const keywords = new Set(['Entidad']);
    const types = new Set(['Flotante', 'Entero', 'Texto', 'Booleano']);
    while (cursor < src.length) {
        const char = src[cursor];
        if (char === '\n') {
            line++;
            cursor++;
            continue;
        }
        if (/\s/.test(char)) {
            cursor++;
            continue;
        }
        if (['{', '}', '[', ']', ':', ','].includes(char)) {
            tokens.push({ type: 'SYMBOL', value: char, line });
            cursor++;
            continue;
        }
        if (/[0-9]/.test(char)) {
            let num = '';
            while (cursor < src.length && /[0-9.]/.test(src[cursor])) {
                num += src[cursor++];
            }
            tokens.push({ type: 'NUMBER', value: num, line });
            continue;
        }
        if (/[a-zA-Z_]/.test(char)) {
            let ident = '';
            while (cursor < src.length && /[a-zA-Z0-9_]/.test(src[cursor])) {
                ident += src[cursor++];
            }
            if (keywords.has(ident))
                tokens.push({ type: 'KEYWORD', value: ident, line });
            else if (types.has(ident))
                tokens.push({ type: 'TYPE', value: ident, line });
            else
                tokens.push({ type: 'IDENTIFIER', value: ident, line });
            continue;
        }
        throw new Error(`[Lexer Error] Carácter inesperado '${char}' en línea ${line}`);
    }
    tokens.push({ type: 'EOF', value: '', line });
    return tokens;
}
