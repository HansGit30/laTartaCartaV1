import { db, check } from '../../lib/supabase';
import type { MovementKind } from './inventory.types';
export async function registerMovement(id:string,kind:MovementKind,qty:number,reason:string,notes:string){check(await db.rpc('register_movement',{pid:id,kind,qty,motive:reason,detail:notes}));}
