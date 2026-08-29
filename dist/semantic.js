"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeAndLower = analyzeAndLower;
function analyzeAndLower(ast) {
    const ir = [];
    for (const entity of ast) {
        const fields = entity.attributes.map(attr => {
            let tsType;
            switch (attr.type) {
                case 'Flotante':
                case 'Entero':
                    tsType = 'number';
                    break;
                case 'Texto':
                    tsType = 'string';
                    break;
                case 'Booleano':
                    tsType = 'boolean';
                    break;
                default:
                    throw new Error(`[Semantic Error] Tipo desconocido '${attr.type}'`);
            }
            let min;
            let max;
            for (const c of attr.constraints) {
                if (['min', 'max'].includes(c.name) && tsType !== 'number') {
                    throw new Error(`[Semantic Error] Restricción '${c.name}' no válida para el tipo ${attr.type} en el campo ${attr.name}`);
                }
                if (c.name === 'min')
                    min = Number(c.value);
                if (c.name === 'max')
                    max = Number(c.value);
            }
            return { name: attr.name, tsType, min, max, required: true };
        });
        ir.push({ name: entity.name, fields });
    }
    return ir;
}
