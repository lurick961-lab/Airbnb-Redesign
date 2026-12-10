import { useState } from 'react';
import { Card } from '@/components/Card';
import { Chips } from '@/components/Chips';
import { IconButton } from '@/components/IconButton';
import { Header, Footer, detailPath, SearchGlyph, CompactSearch } from './Shared';
import hero from '../../my-assets/images/featured-dining-room.png';
import listings from './listings.json';

const reservations = [
  ['UPCOMING','Anmok Beach House','Dec 14 – 19 · 4 guests'],
  ['PAST STAY','Coffee Street Studio','Nov 7 – 10 · 2 guests'],
  ['CANCELED','Winter Garden House','Oct 3 – 5 · 2 guests']
];
const categories = ['All stays','Entire homes','Guesthouses','Studios'];
function StaySearch() {
  return <form id="stay-search" className="stay-search" role="search" onSubmit={e=>{e.preventDefault();document.getElementById('nearby')?.focus();}}>
    {[['Where','Search destinations'],['Check-in','Add dates'],['Check-out','Add dates'],['Who','Add guests']].map(([name,hint])=>
      <label key={name}>{name}<input name={name} placeholder={hint} autoComplete="off"/></label>)}
    <IconButton type="submit" label="Search nearby stays" icon={<SearchGlyph/>}/>
  </form>;
}
export default function HomePage() {
  const [category,setCategory]=useState('All stays');
  const [saved,setSaved]=useState<string[]>([]);
  const shown=listings.filter(s=>category==='All stays'||s.location.toLowerCase().includes(({ 'Entire homes':'entire home','Guesthouses':'guesthouse','Studios':'studio'} as Record<string,string>)[category]||''));
  return <><Header/><main className="container">
    <section className="hero"><a className="hero-photo" href={detailPath} aria-label="View Anmok Beach House"><img src={hero} alt="Sunlit dining room at Anmok Beach House"/></a>
      <div className="hero-copy"><p className="eyebrow">SOUTH KOREA　/　COASTAL STAYS</p><h1>A slower stay<br/>in Gangneung.</h1>
      <p>A sunlit home with room for four, a full kitchen and the beach an eight-minute walk away.</p><a className="pill" href={detailPath}>Explore this stay →</a></div><StaySearch/></section>
    <section className="reservations"><h2>Your reservations</h2><div className="reservations-row">{reservations.map(([status,name,meta])=><Card key={name}><strong>Your reservation</strong><div className="res-content"><div className="res-image" aria-hidden="true"/><div><small data-status={status}>{status}</small><strong>{name}</strong><span>{meta}</span></div></div></Card>)}</div></section>
    <section id="nearby" tabIndex={-1}><h2>Explore nearby stays</h2><p>A collection of homes around Gangneung and the east coast.</p>
    <div className="browse"><div className="chips">{categories.map(c=><Chips key={c} selected={category===c} onClick={()=>setCategory(c)}>{c}</Chips>)}</div><CompactSearch/></div>
    <div className="listing-grid">{shown.map(s=><article className="listing" key={s.name}>
      <div className="blank-photo">{s===listings[0]&&<a className="photo-link" href={detailPath} aria-label={'Open '+s.name}/>}
      <button className="heart" aria-label={'Save '+s.name} aria-pressed={saved.includes(s.name)} onClick={()=>setSaved(prev=>prev.includes(s.name)?prev.filter(n=>n!==s.name):[...prev,s.name])}>{saved.includes(s.name)?'♥':'♡'}</button><span className="photo-dots" aria-hidden="true">● ● ● ● ●</span></div>
      <div className="listing-line"><strong>{s===listings[0]?<a href={detailPath}>{s.name}</a>:s.name}</strong><span>★ {s.rating}</span></div><p>{s.location}</p><p>{s.dates}</p><strong>{s.price}</strong>
    </article>)}</div></section></main><Footer/></>;
}
