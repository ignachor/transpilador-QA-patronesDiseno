"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCode = generateCode;
function generateCode(entities) {
    return entities.map(e => {
        const fileNameBase = e.name.toLowerCase();
        // 1. Interfaces y Validator
        const modelCode = `// AUTO-GENERADO POR DSL - NO EDITAR MANUALMENTE
export interface ${e.name} {
${e.fields.map(f => `  ${f.name}: ${f.tsType};`).join('\n')}
}

export function validate${e.name}(data: Partial<${e.name}>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
${e.fields.map(f => {
            let checks = '';
            if (f.min !== undefined) {
                checks += `  if (data.${f.name} !== undefined && data.${f.name} < ${f.min}) errors.push('${f.name} debe ser >= ${f.min}');\n`;
            }
            return checks;
        }).join('')}
  return { valid: errors.length === 0, errors };
}
`;
        // 2. Tests de Bordes (TDD)
        const specCode = `// AUTO-GENERADO POR DSL - NO EDITAR MANUALMENTE
import { validate${e.name} } from './${fileNameBase}.generated';

describe('${e.name} - Casos de Borde (Generados)', () => {
${e.fields.filter(f => f.min !== undefined).map(f => `
  it('debe invalidar si ${f.name} es menor al límite inferior (${f.min})', () => {
    const payload = { ${f.name}: ${f.min - 1} };
    const res = validate${e.name}(payload);
    expect(res.valid).toBe(false);
    expect(res.errors).toContain('${f.name} debe ser >= ${f.min}');
  });

  it('debe aceptar si ${f.name} cumple el límite inferior (${f.min})', () => {
    const payload = { ${f.name}: ${f.min} };
    const res = validate${e.name}(payload);
    expect(res.valid).toBe(true);
  });
`).join('\n')}
});
`;
        return {
            modelFile: `${fileNameBase}.generated.ts`,
            specFile: `${fileNameBase}.generated.spec.ts`,
            modelCode,
            specCode
        };
    });
}
