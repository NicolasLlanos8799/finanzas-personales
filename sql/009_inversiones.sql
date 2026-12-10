-- 009_inversiones.sql — categoría de gasto «Inversiones» para todos los usuarios existentes
-- Es idempotente: si ya existe no se toca (ni su presupuesto). Los usuarios nuevos la reciben
-- desde src/lib/altas.ts. Aplicada en producción el 10 dic 2026.
INSERT INTO categorias (usuario_id, nombre_categoria, tipo, presupuesto_mensual, es_por_clasificar)
SELECT u.id, 'Inversiones', 'egreso'::tipo_transaccion, 0, FALSE
  FROM usuarios u
ON CONFLICT (usuario_id, nombre_categoria, tipo) DO NOTHING;
