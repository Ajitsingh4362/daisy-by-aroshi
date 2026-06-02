import ProductDetail from './product-detail';import { products } from '@/data/seed';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default function ProductPage({params}){const p=products.find(x=>x.slug===params.slug)||products[0];return <ProductDetail product={p}/>}
