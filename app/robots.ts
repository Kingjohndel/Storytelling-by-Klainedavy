import type { MetadataRoute } from 'next';
import { business } from '../lib/content';
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',...(business.previewMode?{disallow:'/'}:{allow:'/',disallow:'/api/'})},sitemap:business.url+'/sitemap.xml'};}
