import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Header } from './Shared';
import dining from '../../my-assets/images/dining-room.png';
import hall from '../../my-assets/images/entrance-hall.png';
import table from '../../my-assets/images/dining-details.png';
import seasonal from '../../my-assets/images/seasonal-touches.png';

function BookingSummary() {
  return <aside aria-label="Booking summary"><Card>
    <div className="price-line"><span><del>$260</del> <strong>$240</strong> night</span><span>★ 4.98 · 487 reviews</span></div>
    <div className="booking-dates"><div><small>CHECK-IN</small>12/14/2026</div><div><small>CHECKOUT</small>12/19/2026</div><div><small>GUESTS</small>4 guests</div></div>
    <Button fullWidth disabled aria-label="Reserve, unavailable in the prototype">Reserve</Button><p className="charge-note">You won’t be charged yet</p>
    <dl className="price-breakdown">{[['$240 × 5 nights','$1,200'],['Weekly discount','$0'],['Cleaning fee','$60'],['Service fee','$0'],['Total before taxes','$1,260']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </Card></aside>;
}
export default function ListingDetailPage() {
  return <><Header detail/><main className="container detail"><a className="pill" href="/">←　All stays</a>
    <p className="eyebrow">GANGNEUNG　/　SOUTH KOREA</p><h1>Anmok Beach House</h1><p>Entire home　·　4 guests　·　2 bedrooms　·　2 bathrooms</p>
    <div className="photo-grid">{[[dining,'Dining room'],[hall,'Entrance hall'],[table,'Dining details'],[seasonal,'Seasonal touches']].map(([src,alt])=><img key={src} src={src} alt={alt}/>)}</div>
    <div className="detail-columns"><div><section><h2>About this home</h2><p>Walk to Anmok Beach for the morning sea air, then settle in around the dining table. Two bedrooms and a full kitchen make this a comfortable base for four.</p></section>
    <section><h2>What this place offers</h2><p>Full kitchen　 ·　 Dining area　 ·　 Beach access nearby</p></section>
    <section><h2>Where you’ll sleep</h2><div className="beds">{[1,2].map(n=><Card key={n}><span aria-hidden="true">▤</span><strong>Bedroom {n}</strong><span>1 queen bed</span></Card>)}</div></section></div><BookingSummary/></div>
  </main></>;
}
