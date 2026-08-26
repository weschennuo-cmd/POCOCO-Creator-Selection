const SUPABASE_URL = "https://cifqjaqlltvcbjxsetip.supabase.co";
const SUPABASE_KEY = "sb_publishable_nlShMzhjH1sZfwzwBazHeA_UzukEnCn";
const TABLE = "creator_inventory";

const baseHeaders = { apikey: SUPABASE_KEY, "Content-Type": "application/json" };

export async function readInventoryFromSupabase(accessToken) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?select=disc_id,in_stock`, {
    headers: { ...baseHeaders, Authorization: `Bearer ${accessToken || SUPABASE_KEY}` },
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Inventory is temporarily unavailable.");
  const rows = await response.json();
  return Object.fromEntries(rows.map((row) => [row.disc_id, row.in_stock]));
}

export async function signInAdmin(email, password) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: baseHeaders,
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (!response.ok) throw new Error("The email or password is incorrect.");
  return data;
}

export async function saveInventoryToSupabase(inventory, accessToken) {
  const rows = Object.entries(inventory).map(([disc_id, in_stock]) => ({ disc_id, in_stock }));
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?on_conflict=disc_id`, {
    method: "POST",
    headers: {
      ...baseHeaders,
      Authorization: `Bearer ${accessToken}`,
      Prefer: "resolution=merge-duplicates"
    },
    body: JSON.stringify(rows)
  });
  if (!response.ok) throw new Error("Changes could not be saved. Please sign in again.");
}
