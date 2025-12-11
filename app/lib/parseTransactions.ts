export function extractTransactions(document: any) {
  const tx: any[] = [];

  for (const entity of document.entities ?? []) {
    if (entity.type !== "table_item") continue;

    const row: any = {};

    for (const prop of entity.properties ?? []) {
      const text = prop.textAnchor?.content?.trim() ?? "";

      switch (prop.type) {
        case "table_item/transaction_deposit_date":
        case "table_item/transaction_withdrawal_date":
          row.date = text;
          break;

        case "table_item/transaction_deposit_description":
        case "table_item/transaction_withdrawal_description":
          row.description = text;
          break;

        case "table_item/transaction_deposit":
          row.amount = Number(text);
          row.type = "deposit";
          break;

        case "table_item/transaction_withdrawal":
          row.amount = -Math.abs(Number(text));
          row.type = "withdrawal";
          break;
      }
    }

    if (row.date && row.description && typeof row.amount === "number") {
      tx.push(row);
    }
  }

  return tx;
}
