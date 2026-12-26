import { Layers, Store, Package, CirclePlus, ChartNoAxesCombined, Wallet, Megaphone, ClipboardList } from "lucide-react";
import { loadOrders } from "@/lib/order-backend";
import OrderClicks from "./order-clicks";
import StockAlerts from "./stock-alerts";
import OrdersClient, {type Order} from "./orders-client";
import "./style.css";
export const dynamic="force-dynamic";
export const runtime="nodejs";
export default async function Dashboard(){
 let orders:Order[]=[]; let unavailable=false;
 try {const result=await loadOrders() as {orders:Order[]};orders=result.orders||[];}catch(error){console.error("Dashboard load failed",error);unavailable=true;}
 return <main className="dash orders-dashboard">
   <header className="db-bar">
     <a className="db-logo" href="/"><Layers aria-hidden/> Mustahr Store</a>
     <nav aria-label="Tableau de bord">
       <a href="/dashboard" aria-current="page"><ClipboardList/>Commandes</a>
       <a href="/dashboard/products"><Package/>Produits</a>
       <a href="/dashboard/products/new"><CirclePlus/>Ajouter un produit</a>
       <a href="/dashboard/statistics"><ChartNoAxesCombined/>Statistiques</a>
       <a href="/dashboard/profit"><Wallet/>Bénéfices</a>
       <a href="/dashboard/campaigns"><Megaphone/>Publicités</a>
     </nav>
     <a className="store-link" href="/"><Store/>Voir la boutique</a>
   </header>
   <StockAlerts/>
   <OrdersClient initialOrders={orders} unavailable={unavailable}/>
   <OrderClicks/>
 </main>
}
