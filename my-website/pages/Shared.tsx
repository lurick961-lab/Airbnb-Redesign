import { Link } from '@/components/Link';
import brand from '../../my-assets/images/brand.png';
import account from '../../my-assets/images/account.png';
import './coastal.css';

export const detailPath = '/stays/anmok-beach-house';

export function Header({ detail = false }: { detail?: boolean }) {
  return <header className="site-header"><div className="header-inner">
    <Link href="/" aria-label="Airbnb home"><img width="102" height="32" src={brand} alt="Airbnb" /></Link>
    {detail && <CompactSearch />}
    <img className="account" width="249" height="38" src={account} alt="Become a Host, language and account" />
  </div></header>;
}

export function CompactSearch() {
  return <a className="compact-search" href="/#stay-search" aria-label="Choose destination, dates and guests">
    <span>Anywhere</span><span>Any week</span><span>Add guests</span><SearchGlyph />
  </a>;
}

export function SearchGlyph() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>;
}

const destinations = [['Gangneung','Beach houses'],['Sokcho','Guesthouses'],['Yangyang','Surf stays'],['Pyeongchang','Mountain cabins'],['Jeongdongjin','Seaside apartments'],['Donghae','Family homes'],['Goseong','Quiet cottages'],['Samcheok','Coastal stays']];
const columns = [['Support','Help Center','Get help with a safety issue','AirCover','Accessibility support','Cancellation options'],['Hosting','Airbnb your home','AirCover for Hosts','Hosting resources','Community Center','Responsible hosting'],['Airbnb','Newsroom','Careers','Investors','Gift cards','Emergency stays']];
export function Footer() {
  return <footer><div className="container footer-inner"><h2>Inspiration for future getaways</h2>
    <div className="destination-grid">{destinations.map(([name,kind])=><div key={name}><strong>{name}</strong><p>{kind}</p></div>)}</div>
    <div className="footer-cols">{columns.map(([heading,...items])=><section key={heading}><h3>{heading}</h3>{items.map(i=><p key={i}>{i}</p>)}</section>)}</div>
    <div className="legal"><span>© 2026 Airbnb, Inc.　 ·　 Privacy　 ·　 Terms</span><span>English (US)　 ·　 USD</span></div>
  </div></footer>;
}
