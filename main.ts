import { tokenize } from './lexer';
import { Parser } from './parser';
import { analyzeAndLower } from './semantic';
import { generateCode } from './codegen';
import * as fs from 'fs';

const dslCode = `
Entidad Producto {
  precio: Precio [min: 0] 
}
`;

function compile() {
  const tokens = tokenize(dslCode);
  const parser = new Parser(tokens);
  const ast = parser.parse();
  const ir = analyzeAndLower(ast);
  const outputs = generateCode(ir);

  for (const out of outputs) {
    fs.writeFileSync(out.modelFile, out.modelCode);
    fs.writeFileSync(out.specFile, out.specCode);
    console.log(`✓ Generado: ${out.modelFile}`);
    console.log(`✓ Generado: ${out.specFile}`);
  }
}

compile();