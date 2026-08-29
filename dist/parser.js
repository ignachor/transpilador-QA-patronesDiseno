"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Parser = void 0;
class Parser {
    constructor(tokens) {
        this.tokens = tokens;
        this.pos = 0;
    }
    peek() { return this.tokens[this.pos]; }
    consume(expectedValue) {
        const t = this.tokens[this.pos++];
        if (expectedValue && t.value !== expectedValue) {
            throw new Error(`[Syntax Error] Se esperaba '${expectedValue}', se obtuvo '${t.value}' en línea ${t.line}`);
        }
        return t;
    }
    parse() {
        const entities = [];
        while (this.peek().type !== 'EOF') {
            entities.push(this.parseEntity());
        }
        return entities;
    }
    parseEntity() {
        this.consume('Entidad');
        const nameToken = this.consume();
        this.consume('{');
        const attributes = [];
        while (this.peek().value !== '}') {
            attributes.push(this.parseAttribute());
        }
        this.consume('}');
        return { name: nameToken.value, attributes };
    }
    parseAttribute() {
        const name = this.consume().value;
        this.consume(':');
        const type = this.consume().value;
        const constraints = [];
        if (this.peek().value === '[') {
            this.consume('[');
            while (this.peek().value !== ']') {
                const cName = this.consume().value;
                this.consume(':');
                const cVal = this.consume().value;
                constraints.push({ name: cName, value: isNaN(Number(cVal)) ? cVal : Number(cVal) });
            }
            this.consume(']');
        }
        return { name, type, constraints };
    }
}
exports.Parser = Parser;
