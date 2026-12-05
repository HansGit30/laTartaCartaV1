import { db, configured } from '../../lib/supabase';
declare global {
    interface Window {
        tartaDB: typeof db | null;
    }
}
window.tartaDB = configured ? db : null;
