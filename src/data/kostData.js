import kostExteriorDay from '../assets/kost-exterior-day.jpg';
import kostTerraceDay from '../assets/kost-terrace-day.jpg';
import kostRoomInterior from '../assets/kost-room-interior.jpg';
import kostBathroom from '../assets/kost-bathroom.jpg';
import kostRealFront from '../assets/kost-real-front.jpg';
import kostRealTerrace from '../assets/kost-real-terrace.jpg';
import deluxeInterior from '../assets/deluxe-interior.jpg';
import deluxeFront2f from '../assets/deluxe-front-2f.jpg';
import deluxeBalcony2f from '../assets/deluxe-balcony-2f.jpg';

export const WA_NUMBER = '6287892608549';

export const waLink = (
  message = 'Halo, saya tertarik untuk mengetahui informasi kamar Kost H Royani. Apakah masih tersedia?'
) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Kos+H+ROYANI/@-6.4781177,108.3077469,21z/data=!4m7!3m6!1s0x2e6ec79f176277c7:0x7e0b67ce56c6f2f8!4b1!8m2!3d-6.4780891!4d108.3076789!16s%2Fg%2F11_14z63_5!18m1!1e1?entry=tts&g_ep=EgoyMDI2MTIxNC4wIOC7DCoASAFQAw%3D%3D&skid=e1639769-67a9-4a69-b944-6c415c838846';

export const FACEBOOK_URL = 'https://www.facebook.com/kosHROYANI/';

export const KOST_COORDS = {
  lat: -6.4780891,
  lng: 108.3076789,
};

export const getGoogleMapsEmbedUrl = (lang = 'id', coords = KOST_COORDS, zoom = 18) =>
  `https://maps.google.com/maps?q=${coords.lat},${coords.lng}&hl=${lang === 'en' ? 'en' : 'id'}&z=${zoom}&output=embed`;

export const getGoogleMapsDirectionsUrl = (coords) =>
  `https://www.google.com/maps/dir/?api=1&origin=${KOST_COORDS.lat},${KOST_COORDS.lng}&destination=${coords.lat},${coords.lng}`;

export const IMAGES = {
  heroExterior: kostExteriorDay,
  terraceDay: kostTerraceDay,
  roomInterior: kostRoomInterior,
  bathroom: kostBathroom,
  realFront: kostRealFront,
  realTerrace: kostRealTerrace,
  deluxeInterior,
  deluxeFront2f,
  deluxeBalcony2f,
};

export const LEASE_PLANS = [
  { months: 1, discount: 0 },
  { months: 3, discount: 100000 },
  { months: 6, discount: 200000 },
  { months: 12, discount: 350000 },
];

export function formatRupiah(amount) {
  return `Rp${Number(amount).toLocaleString('id-ID')}`;
}

export function calculateLeaseTotal(monthlyPrice, months) {
  const plan = LEASE_PLANS.find((p) => p.months === months) || LEASE_PLANS[0];
  const baseTotal = monthlyPrice * plan.months;
  const finalTotal = baseTotal - plan.discount;
  return {
    months: plan.months,
    discount: plan.discount,
    baseTotal,
    finalTotal,
  };
}
