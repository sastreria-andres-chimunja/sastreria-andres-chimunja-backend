/**
 * Insumos de CONFECCIÓN que se le cobran al empleado: valor opcional por
 * ítem que se descuenta de lo que gana por ese ítem cuando se le paga en la
 * nómina (comisión − insumos). Nulo = sin descuento (y siempre en arreglos).
 *
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema.alterTable("itemPedido", (table) => {
    table.decimal("valorInsumos", 12, 2).nullable();
  });
}

export async function down(knex) {
  return knex.schema.alterTable("itemPedido", (table) => {
    table.dropColumn("valorInsumos");
  });
}
