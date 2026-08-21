import cbnPosterImg from '../assets/images/cbn_schemes_poster_1787350127197.jpg';
import annadataBannerImg from '../assets/images/annadata_sukhibhava_banner_1787354233323.jpg';
import deepamBannerImg from '../assets/images/deepam_gas_banner_1787354248955.jpg';
import thallikiBannerImg from '../assets/images/thalliki_vandanam_banner_1787354263225.jpg';

export interface PromotionalBanner {
  id: string;
  title: string;
  teluguTitle: string;
  subtitle: string;
  badge: string;
  secondaryBadge: string;
  imageUrl: string;
  imageAlt: string;
  targetSchemeId?: string;
  highlightStat: string;
  highlightLabel: string;
  accentColor: string;
}

export const PROMOTIONAL_BANNERS: PromotionalBanner[] = [
  {
    id: 'cbn-super-six-vision',
    title: 'Hon\'ble Chief Minister Sri Nara Chandrababu Naidu',
    teluguTitle: 'శ్రీ నారా చంద్రబాబు నాయుడు • గౌరవ ముఖ్యమంత్రి',
    subtitle: 'Swarna Andhra Vision 2047 & Super Six Welfare Schemes Direct Delivery',
    badge: 'సూపర్ సిక్స్ పథకాలు',
    secondaryBadge: 'నవ్యాంధ్ర సంక్షేమ విజన్',
    imageUrl: cbnPosterImg,
    imageAlt: "Hon'ble Chief Minister Sri Nara Chandrababu Naidu - Government of Andhra Pradesh",
    targetSchemeId: 'annadata-sukhibhava',
    highlightStat: '₹1,500 - ₹20,000',
    highlightLabel: 'Direct Welfare Assistance',
    accentColor: 'from-amber-500 to-emerald-600',
  },
  {
    id: 'annadata-sukhibhava-banner',
    title: 'Annadata Sukhibhava • Farmer Support',
    teluguTitle: 'అన్నదాత సుఖీభవ • రైతు సంక్షేమ పథకం',
    subtitle: 'Direct financial investment support of ₹20,000 per year for farmer & tenant families',
    badge: 'రైతు భరోసా',
    secondaryBadge: '₹20,000 / ఏడాదికి',
    imageUrl: annadataBannerImg,
    imageAlt: 'Andhra Pradesh Annadata Sukhibhava Rythu Welfare Scheme',
    targetSchemeId: 'annadata-sukhibhava',
    highlightStat: '₹20,000/yr',
    highlightLabel: '3 DBT Installments',
    accentColor: 'from-amber-400 to-yellow-600',
  },
  {
    id: 'deepam-free-gas-banner',
    title: 'Deepam 2.0 • 3 Free LPG Gas Cylinders',
    teluguTitle: 'దీపం 2.0 పథకం • ఉచిత గ్యాస్ సిలిండర్లు',
    subtitle: 'Free domestic LPG cylinder refills every year with 100% direct subsidy reimbursement',
    badge: 'ఉచిత గ్యాస్ సిలిండర్లు',
    secondaryBadge: '3 సిలిండర్లు / ఏడాదికి',
    imageUrl: deepamBannerImg,
    imageAlt: 'Andhra Pradesh Deepam 2.0 Free LPG Cooking Gas Scheme',
    targetSchemeId: 'deepam-free-gas',
    highlightStat: '3 Cylinders/yr',
    highlightLabel: '100% Govt Subsidy',
    accentColor: 'from-teal-400 to-emerald-600',
  },
  {
    id: 'thalliki-vandanam-banner',
    title: 'Thalliki Vandanam • Mother & Student Grant',
    teluguTitle: 'తల్లికి వందనం • విద్యా ప్రోత్సాహకం',
    subtitle: 'Annual education assistance of ₹15,000 directly to mother\'s bank account for school children',
    badge: 'విద్యార్థి ప్రోత్సాహం',
    secondaryBadge: '₹15,000 / విద్యార్థికి',
    imageUrl: thallikiBannerImg,
    imageAlt: 'Andhra Pradesh Thalliki Vandanam Education Scheme',
    targetSchemeId: 'thalliki-vandanam',
    highlightStat: '₹15,000/child',
    highlightLabel: 'Direct Bank Transfer',
    accentColor: 'from-blue-400 to-indigo-600',
  },
];
