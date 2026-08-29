// AUTO-GENERADO POR DSL - NO EDITAR MANUALMENTE
export interface Producto {
  precio: number;
}

export function validateProducto(data: Partial<Producto>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (data.precio !== undefined && data.precio > 0) errors.push('precio debe ser >= 0');

  return { valid: errors.length === 0, errors };
}
