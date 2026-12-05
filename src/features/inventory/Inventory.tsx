import {useState} from 'react';
import type {AdminState} from '../admin/useAdmin';
import type {InventoryTab} from './inventory.types';
import InventoryStats from './components/InventoryStats';
import InventoryTabs from './components/InventoryTabs';
import StockTable from './components/StockTable';
import MovementForm from './components/MovementForm';
import KardexTable from './components/KardexTable';
export default function Inventory({state}:{state:AdminState}){const [tab,T]=useState<InventoryTab>('Stock');return <><InventoryStats state={state}/><article><InventoryTabs tab={tab} onChange={T}/>{tab==='Stock'?<StockTable products={state.products}/>:tab==='Kardex'?<KardexTable state={state}/>:<MovementForm key={tab} state={state} kind={tab==='Ingresos'?'in':tab==='Salidas'?'out':'loss'}/>}</article></>}
