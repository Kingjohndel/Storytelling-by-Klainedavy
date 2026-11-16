import type { MetadataRoute } from 'next';
import { business,publishedStories } from '../lib/content';
export default function sitemap():MetadataRoute.Sitemap{return ['','/stories','/about','/experience','/inquire','/privacy',...publishedStories.map(s=>`/stories/${s.slug}`)].map(path=>({url:business.url+path,changeFrequency:'monthly',priority:path===''?1:.7}));}
