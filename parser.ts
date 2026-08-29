import { Token } from './lexer';

export interface ConstraintNode {
  name: string;
  value: number | string | boolean;
}

export interface AttributeNode {
  name: string;
  type: string;
  constraints: ConstraintNode[];
}

export interface EntityNode {
  name: string;
  attributes: AttributeNode[];
}

export class Parser {
  private pos = 0;
  constructor(private tokens: Token[]) {}

  private peek(): Token { return this.tokens[this.pos]; }
  private consume(expectedValue?: string): Token {
    const t = this.tokens[this.pos++];
    if (expectedValue && t.value !== expectedValue) {
      throw new Error(`[Syntax Error] Se esperaba '${expectedValue}', se obtuvo '${t.value}' en línea ${t.line}`);
    }
    return t;
  }

  public parse(): EntityNode[] {
    const entities: EntityNode[] = [];
    while (this.peek().type !== 'EOF') {
      entities.push(this.parseEntity());
    }
    return entities;
  }

  private parseEntity(): EntityNode {
    this.consume('Entidad');
    const nameToken = this.consume();
    this.consume('{');

    const attributes: AttributeNode[] = [];
    while (this.peek().value !== '}') {
      attributes.push(this.parseAttribute());
    }
    this.consume('}');
    return { name: nameToken.value, attributes };
  }

  private parseAttribute(): AttributeNode {
    const name = this.consume().value;
    this.consume(':');
    const type = this.consume().value;
    const constraints: ConstraintNode[] = [];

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