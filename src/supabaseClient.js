import { createClient } from "@supabase/supabase-js";

const supabase = createClient(import.meta.env.PUBLISHABLE_DEFAULT_KEY, import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY);
export default supabase;
