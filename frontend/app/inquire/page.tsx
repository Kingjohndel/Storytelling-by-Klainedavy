import type { Metadata } from 'next';
import InquiryForm from '../../components/InquiryForm';
import { business } from '../../lib/content';
import { Photo } from '../../components/Photography';
export const metadata:Metadata={title:'Tell Me Your Story',description:'Begin a conversation with Storytelling By KlaineDavy. Share your idea or contact the official photography page.',alternates:{canonical:'/inquire'}};
export default function Inquire(){return <main id="main" className="inquiry-layout"><aside className="inquiry-aside"><span className="eyebrow">A new page begins here</span><h1>Tell me<br /><em>your story.</em></h1><p>The people you love. A day you’re planning. Something you want to hold onto. Start wherever feels right.</p><a className="text-link" href={business.facebook} target="_blank" rel="noopener noreferrer">Connect on Facebook <span aria-hidden="true">↗</span></a><figure><Photo photo={{file:'hands',alt:'A hand brushing through tall grass'}}/><figcaption>Illustrative preview photograph</figcaption></figure></aside><InquiryForm/></main>;}
