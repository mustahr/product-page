import { redirect } from 'next/navigation';
import ProductPage from './product-client';
export default async function Page({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 if(id==='bc-touch-mykhmariya') redirect('/bc-touch-mykhmariya.html');
 return <ProductPage params={params}/>;
}
