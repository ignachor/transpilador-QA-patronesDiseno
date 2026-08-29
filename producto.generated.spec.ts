// AUTO-GENERADO POR DSL - NO EDITAR MANUALMENTE
import { validateProducto } from './producto.generated';

describe('Producto - Casos de Borde (Generados)', () => {

  it('debe invalidar si precio es menor al límite inferior (0)', () => {
    const payload = { precio: -1 };
    const res = validateProducto(payload);
    expect(res.valid).toBe(false);
    expect(res.errors).toContain('precio debe ser >= 0');
  });

  it('debe aceptar si precio cumple el límite inferior (0)', () => {
    const payload = { precio: 0 };
    const res = validateProducto(payload);
    expect(res.valid).toBe(true);
  });

});
