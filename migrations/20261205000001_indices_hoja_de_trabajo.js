/**
 * Índices para que la "Hoja de trabajo" cargue rápido. Postgres no indexa
 * solo las llaves foráneas: sin estos, por CADA pedido se recorría la tabla
 * de ítems completa (conteos, empleado asignado, fotos) y la consulta inicial
 * tardaba varios segundos con ~2.000 pedidos.
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  await knex.raw(`CREATE INDEX IF NOT EXISTS "itempedido_idpedido_index" ON "itemPedido" ("idPedido")`);
  await knex.raw(`CREATE INDEX IF NOT EXISTS "itempedido_idempleado_index" ON "itemPedido" ("idEmpleado")`);
  await knex.raw(`CREATE INDEX IF NOT EXISTS "imagenes_referencia_index" ON imagenes ("tipoReferencia", "idReferencia")`);
  await knex.raw(`CREATE INDEX IF NOT EXISTS "pedido_fechaentrega_index" ON pedido ("fechaEntrega")`);
  await knex.raw(`CREATE INDEX IF NOT EXISTS "pedido_created_at_index" ON pedido (created_at)`);
}

export async function down(knex) {
  await knex.raw(`DROP INDEX IF EXISTS "itempedido_idpedido_index"`);
  await knex.raw(`DROP INDEX IF EXISTS "itempedido_idempleado_index"`);
  await knex.raw(`DROP INDEX IF EXISTS "imagenes_referencia_index"`);
  await knex.raw(`DROP INDEX IF EXISTS "pedido_fechaentrega_index"`);
  await knex.raw(`DROP INDEX IF EXISTS "pedido_created_at_index"`);
}
