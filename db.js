const db = supabase.createClient("https://einupoyirskwgxonjxwt.supabase.co", "sb_publishable_-VpOh8blqW_F2rdQYqmVJw_Rf_Rq4Gt");
const loaded = {};
const realFetch = window.fetch.bind(window);
window.fetch = async (url, options) => {
  const name = { "recipes.json": "recipes", "exercises.json": "exercises" }[url];
  if (!name) return realFetch(url, options);
  const { data, error } = await db.from("content").select("data").eq("key", name).single();
  if (error) throw error;
  loaded[name] = true;
  return new Response(JSON.stringify(data.data));
};