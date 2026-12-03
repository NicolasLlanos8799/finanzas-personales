-- 008_categorias_nuevas.sql — más categorías para todos los usuarios existentes
--   gastos:   Salidas, Viajes, Otros gastos, Restaurantes, Educación, Ropa
--   ingresos: Salario
-- Es idempotente: si una categoría ya existe no se toca (ni su presupuesto). Los usuarios nuevos
-- las reciben desde src/lib/altas.ts.
INSERT INTO categorias (usuario_id, nombre_categoria, tipo, presupuesto_mensual, es_por_clasificar)
SELECT u.id, v.nombre, v.tipo::tipo_transaccion, 0, FALSE
  FROM usuarios u
 CROSS JOIN (VALUES
   ('Salidas', 'egreso'), ('Viajes', 'egreso'), ('Otros gastos', 'egreso'),
   ('Restaurantes', 'egreso'), ('Educación', 'egreso'), ('Ropa', 'egreso'),
   ('Salario', 'ingreso')
 ) AS v(nombre, tipo)
ON CONFLICT (usuario_id, nombre_categoria, tipo) DO NOTHING;
