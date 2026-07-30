import { initialInventory } from "./catalog";

const table = "creator_inventory";
const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
const headers = () => ({
  apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`
});

export async function readInventory() {
  if (!configured()) return { inventory: initialInventory, configured: false };
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${table}?select=disc_id,in_stock`, {
    headers: headers(),
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Unable to read inventory.");
  const rows = await response.json();
  return {
    inventory: { ...initialInventory, ...Object.fromEntries(rows.map((row) => [row.disc_id, row.in_stock])) },
    configured: true
  };
}

export async function writeInventory(inventory) {
  if (!configured()) throw new Error("Persistent inventory storage has not been connected yet.");
  const rows = Object.entries(inventory).map(([disc_id, in_stock]) => ({ disc_id, in_stock }));
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${table}?on_conflict=disc_id`, {
    method: "POST",
    headers: { ...headers(), "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify(rows)
  });
  if (!response.ok) throw new Error("Unable to save inventory.");
}
