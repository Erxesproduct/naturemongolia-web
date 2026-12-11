export type CategoryId =
  | 'all'
  | 'ro-systems'
  | 'faucet-portable'
  | 'replacement-filters'
  | 'water-heaters'
  | 'service';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: 'Nature' | 'Siemens' | 'Nature Service';
  categoryId: Exclude<CategoryId, 'all'>;
  priceMnt: number;
  originalPriceMnt?: number;
  imageUrl: string;
  galleryUrls: string[];
  badge?: string;
  featured?: boolean;
  isReplacementFilter?: boolean;
  shortDescription: string;
  specs: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'Бүх бүтээгдэхүүн',
    description: 'Nature болон Siemens брэндийн бүх ус цэвэршүүлэгч, шүүлтүүр ба ус халаагч',
  },
  {
    id: 'ro-systems',
    name: 'Шугамны RO & Hydrogen',
    description: 'Устөрөгчийн, шүлтлэг (ALK), UV болон RO Energy ус цэвэршүүлэх системүүд',
  },
  {
    id: 'faucet-portable',
    name: 'Цорго, зөөврийн & угаалгын машин',
    description: 'Гал тогооны цорго, зөөврийн болон угаалгын машины ус цэвэршүүлэгч',
  },
  {
    id: 'replacement-filters',
    name: 'Запас шүүлтүүр',
    description: 'Nature болон Siemens цэвэршүүлэгчийн оригинал солих шүүлтүүрүүд',
  },
  {
    id: 'water-heaters',
    name: 'Ус халаагч',
    description: 'Ахуйн зориулалттай Nature цахилгаан ус халаагчууд',
  },
  {
    id: 'service',
    name: 'Засвар, суурилуулалт',
    description: 'Мэргэжлийн суурилуулалт, шүүлтүүр солих болон сэлбэг хэрэгсэл',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'nm-800021',
    sku: 'NM-W19-HYDROGEN',
    name: 'Nature W19 Hydrogen ус цэвэршүүлэгч',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 2100000,
    originalPriceMnt: 2500000,
    imageUrl: 'https://cdn.zochil.shop/5152aeec-acc8-432f-9623-b9f0acdd0b9f.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/5152aeec-acc8-432f-9623-b9f0acdd0b9f.jpg',
      'https://cdn.zochil.shop/5de7f37b-62c3-4fd5-94b3-95c4f0fd0d76.png',
      'https://cdn.zochil.shop/1982c5f3-0af2-491d-aa40-36ffb5da8df9.jpg',
    ],
    badge: 'Flagship · -16%',
    featured: true,
    shortDescription:
      'Устөрөгчөөр баяжуулсан цэвэр ус бэлтгэх дээд зэрэглэлийн RO систем. Халуун, хүйтэн усны ухаалаг удирдлагатай.',
    specs: ['Hydrogen + RO мембран', 'Ухаалаг мэдрэгчтэй дэлгэц', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-800027',
    sku: 'NM-WR0-400',
    name: 'Nature WR0 400 шугамны ус цэвэршүүлэгч',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 1100000,
    originalPriceMnt: 1400000,
    imageUrl: 'https://cdn.zochil.shop/6b3682b2-dbf4-4d62-b34e-4b27ae5fbc49.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/6b3682b2-dbf4-4d62-b34e-4b27ae5fbc49.jpg',
      'https://cdn.zochil.shop/ebfc4df2-e4c5-46f2-ba34-435f334bd285.jpg',
    ],
    badge: 'Хямдрал · -21%',
    featured: true,
    shortDescription:
      '400G өндөр хүчин чадалтай, савгүй (tankless) шугамны RO ус цэвэршүүлэгч. Гал тогооны тавцан доор хэмнэлттэй байрлана.',
    specs: ['400G хурдан шүүлтийн хүчин чадал', 'Олон шатлалт RO технологи', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-416300',
    sku: 'NM-ALKUV',
    name: 'Nature Water ALKUV (Шүлтлэг + UV)',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 1100000,
    originalPriceMnt: 1600000,
    imageUrl: 'https://cdn.zochil.shop/b216ebed-42ad-4a02-8f95-08dca5a46330.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/b216ebed-42ad-4a02-8f95-08dca5a46330.jpg',
      'https://cdn.zochil.shop/bdb19fee-dc70-453d-8984-fc0368043d14.jpg',
    ],
    badge: 'Хямдрал · -31%',
    featured: true,
    shortDescription:
      'Шүлтлэг (Alkaline) эрдэсжүүлэгч болон UV нян устгагчтай цогц ус цэвэршүүлэгч.',
    specs: ['Alkaline эрдэсжүүлэлт', 'UV хэт ягаан туяаны ариутгал', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-536408',
    sku: 'NM-RO-ENERGY-ALK',
    name: 'NATURE-RO ENERGY ALK',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 990000,
    originalPriceMnt: 1200000,
    imageUrl: 'https://cdn.zochil.shop/ebf3b0d0-2eae-4d23-8c6b-8717e30d3f72.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/ebf3b0d0-2eae-4d23-8c6b-8717e30d3f72.jpg',
      'https://cdn.zochil.shop/28c636ab-c549-42c5-a33f-3b98eb533097.jpg',
    ],
    badge: 'Эрэлттэй · -18%',
    featured: true,
    shortDescription:
      'Шугамны RO Energy Alkaline загвар — хлор, зэв, хүнд металлыг 99.9% шүүж шүлтлэг тэнцвэртэй ус гаргана.',
    specs: ['RO + Alkaline шүүлтүүр', 'Өрхийн өдөр тутмын хэрэглээнд', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-536406',
    sku: 'NM-RO-ENERGY-ION',
    name: 'NATURE-RO ENERGY ION загвар',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 990000,
    originalPriceMnt: 1200000,
    imageUrl: 'https://cdn.zochil.shop/140fb66b-306e-4616-ac8c-95c328d9840e.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/140fb66b-306e-4616-ac8c-95c328d9840e.jpg',
      'https://cdn.zochil.shop/14102efe-1a8f-4baa-a585-360e74852997.jpg',
    ],
    badge: 'Хямдрал · -18%',
    featured: true,
    shortDescription:
      'Ионжуулсан цэвэр усны RO Energy ION загвар. Шугаманд шууд холбогдож тогтмол цэвэр усаар хангана.',
    specs: ['RO + ION ионжуулалт', 'Авсаархан хийц', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-386125',
    sku: 'NM-RO-ENERGY',
    name: 'NATURE - RO ENERGY ус цэвэршүүлэгч',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 880000,
    originalPriceMnt: 1100000,
    imageUrl: 'https://cdn.zochil.shop/d92320f1-acd4-45a3-9309-ce55779c9a6d.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/d92320f1-acd4-45a3-9309-ce55779c9a6d.jpg',
      'https://cdn.zochil.shop/0015b1fc-2cff-4056-9f15-7ce9745f6cde.jpg',
    ],
    badge: '-20%',
    featured: true,
    shortDescription:
      'Өрх гэрт хамгийн тохиромжтой сонгодог NATURE RO ENERGY шугамны ус цэвэршүүлэгч.',
    specs: ['5 шатлалт RO шүүлт', 'Зэв, тунадас, үнэр бүрэн арилгана', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-416302',
    sku: 'NM-WATER-PRO',
    name: 'Nature Water (Pro загвар)',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 770000,
    originalPriceMnt: 990000,
    imageUrl: 'https://cdn.zochil.shop/6e8788e3-67c7-4878-a862-df2ac0a4e237.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/6e8788e3-67c7-4878-a862-df2ac0a4e237.jpg',
      'https://cdn.zochil.shop/1d99ffd7-f923-48e2-b23e-d4209e6a2a73.jpg',
    ],
    badge: '-22%',
    shortDescription:
      'Гэр бүл, албан байгууллагад зориулсан өндөр бүтээмжтэй Nature Water цэвэршүүлэх төхөөрөмж.',
    specs: ['Нарийн шүүлтүүрийн систем', 'Хялбар шүүлтүүр солилт', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-416303',
    sku: 'NM-WATER-STD',
    name: 'Nature Water (Standard загвар)',
    brand: 'Nature',
    categoryId: 'ro-systems',
    priceMnt: 660000,
    originalPriceMnt: 880000,
    imageUrl: 'https://cdn.zochil.shop/5f046847-63c3-439b-8407-9e70a63d26b4.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/5f046847-63c3-439b-8407-9e70a63d26b4.jpg',
    ],
    badge: '-25%',
    shortDescription:
      'Боломжит үнэтэй, найдвартай ажиллагаатай Nature Water өрхийн ус цэвэршүүлэгч.',
    specs: ['Олон давхар шүүлт', 'Зай хэмнэх дизайн', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-416306',
    sku: 'NM-HEATER-800',
    name: 'Nature Heater (Өндөр хүчин чадалтай ус халаагч)',
    brand: 'Nature',
    categoryId: 'water-heaters',
    priceMnt: 550000,
    originalPriceMnt: 800000,
    imageUrl: 'https://cdn.zochil.shop/9d44f5e2-c47f-45f2-84be-dbb3c708b9c8.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/9d44f5e2-c47f-45f2-84be-dbb3c708b9c8.jpg',
    ],
    badge: 'Хямдрал · -31%',
    featured: true,
    shortDescription:
      'Амины орон сууц, зуслан болон угаалгын өрөөнд тохиромжтой хурдан халаалттай Nature цахилгаан ус халаагч.',
    specs: ['Температурын ухаалаг хяналт', 'Цахилгаан хамгаалалттай', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-416304',
    sku: 'NM-HEATER-740',
    name: 'Nature Heater (Стандарт ус халаагч)',
    brand: 'Nature',
    categoryId: 'water-heaters',
    priceMnt: 500000,
    originalPriceMnt: 740000,
    imageUrl: 'https://cdn.zochil.shop/3eb19593-dd94-4678-9799-d1f60ca556f6.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/3eb19593-dd94-4678-9799-d1f60ca556f6.jpg',
    ],
    badge: 'Хямдрал · -32%',
    shortDescription:
      'Эрчим хүчний хэмнэлттэй, авсаархан Nature ус халаагч. Халуун ус тасрах үед хамгийн найдвартай шийдэл.',
    specs: ['Эрчим хүч хэмнэгч горим', 'Хэт халалтын хамгаалалт', 'УБ хот дотор үнэгүй хүргэлт'],
  },
  {
    id: 'nm-367163',
    sku: 'SM-PORTABLE',
    name: 'SIEMENS - Зөөврийн ус цэвэршүүлэгч',
    brand: 'Siemens',
    categoryId: 'faucet-portable',
    priceMnt: 79000,
    imageUrl: 'https://cdn.zochil.shop/f5b09dbc-62b2-4fa5-898f-754a96e04985.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/f5b09dbc-62b2-4fa5-898f-754a96e04985.jpg',
      'https://cdn.zochil.shop/01fa50c4-2c2e-47e8-893a-48d082e5d2d7.jpg',
      'https://cdn.zochil.shop/0724bf90-6d89-44ab-bba9-21b434cb87df.jpg',
      'https://cdn.zochil.shop/af33ed4d-1dec-4dea-965b-395edf7fa037.jpg',
    ],
    badge: 'Siemens',
    featured: true,
    shortDescription:
      'Гэр, аялал зугаалга болон оффист авч явахад хялбар Siemens зөөврийн ус цэвэршүүлэгч сав.',
    specs: ['Идэвхжүүлсэн нүүрсэн шүүлтүүр', 'BPA-free эрүүл ахуйн материал', 'Шүүлтүүр солих боломжтой'],
  },
  {
    id: 'nm-498579',
    sku: 'NM-WATER-PH',
    name: 'Nature Water pH ус цэвэршүүлэгч',
    brand: 'Nature',
    categoryId: 'faucet-portable',
    priceMnt: 79000,
    imageUrl: 'https://cdn.zochil.shop/853b9773-bf23-4baf-a677-c09c7507eb34.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/853b9773-bf23-4baf-a677-c09c7507eb34.jpg',
    ],
    shortDescription:
      'Усны pH тэнцвэрийг хадгалж шүлтлэг болгох авсаархан Nature Water pH цэвэршүүлэгч.',
    specs: ['pH тэнцвэржүүлэгч', 'Хялбар хэрэглээ', 'Өдөр тутмын ундны усанд'],
  },
  {
    id: 'nm-387087',
    sku: 'NM-FAUCET',
    name: 'NATURE - Крантны ус цэвэршүүлэгч',
    brand: 'Nature',
    categoryId: 'faucet-portable',
    priceMnt: 69000,
    imageUrl: 'https://cdn.zochil.shop/811375ee-fc24-4e28-98de-18c636c81d0e.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/811375ee-fc24-4e28-98de-18c636c81d0e.jpg',
      'https://cdn.zochil.shop/b5862e5c-04b3-431d-90e8-b4d25d4aa580.jpg',
    ],
    shortDescription:
      'Гал тогооны крантанд шууд суурилуулдаг, зэв, шороо, хлорыг шүүх Nature цоргоны ус цэвэршүүлэгч.',
    specs: ['Олон төрлийн крантанд таарна', 'Энгийн ба шүүлтүүртэй горим шилжүүлэгч', 'Хурдан суурилуулалт'],
  },
  {
    id: 'nm-529206',
    sku: 'SM-FAUCET-ZN',
    name: 'SIEMENS - Цоргоны цайртай цэвэршүүлэгч',
    brand: 'Siemens',
    categoryId: 'faucet-portable',
    priceMnt: 64000,
    imageUrl: 'https://cdn.zochil.shop/6f38fa44-4448-45bd-b168-66dbf2387af8.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/6f38fa44-4448-45bd-b168-66dbf2387af8.jpg',
      'https://cdn.zochil.shop/7d4e0093-bf36-407e-b000-a612c0e849d9.jpg',
    ],
    badge: 'Siemens',
    shortDescription:
      'Цайр (Zinc) агуулсан бактерийн эсрэг шүүлтүүртэй Siemens цоргоны ус цэвэршүүлэгч.',
    specs: ['Цайртай бактерийн эсрэг хамгаалалт', 'Крантанд хялбар бэхлэгдэнэ', 'Запас шүүлтүүр бэлэн'],
  },
  {
    id: 'nm-387360',
    sku: 'SM-WASH-FILTER',
    name: 'SIEMENS - Угаалгын машины ус цэвэршүүлэгч',
    brand: 'Siemens',
    categoryId: 'faucet-portable',
    priceMnt: 45000,
    imageUrl: 'https://cdn.zochil.shop/0386aeec-e17f-491e-aaa3-2acb4dcea934.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/0386aeec-e17f-491e-aaa3-2acb4dcea934.jpg',
    ],
    badge: 'Siemens',
    shortDescription:
      'Угаалгын машины оролтын уснаас зэв, элс, шохойн тунадасыг шүүж машины эдэлгээг уртасгаж хувцсыг цайруулна.',
    specs: ['Бүх төрлийн угаалгын машинд таарна', 'Шохойн тунадас багасгана', 'Тунгалаг их бие'],
  },
  {
    id: 'nm-498580',
    sku: 'NM-FILTER-ALK',
    name: 'Nature Water Filter ALK (Запас шүүлтүүр)',
    brand: 'Nature',
    categoryId: 'replacement-filters',
    priceMnt: 35000,
    imageUrl: 'https://cdn.zochil.shop/8875cbe2-c7a5-419d-837c-97800b0f1ab6.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/8875cbe2-c7a5-419d-837c-97800b0f1ab6.jpg',
      'https://cdn.zochil.shop/9f5e0265-5956-4b27-905c-612a6933b17f.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Nature ус цэвэршүүлэгчийн шүлтлэг (Alkaline) оригинал запас шүүлтүүр. 2+ ширхэг авбал УБ дотор хүргэлт үнэгүй.',
    specs: ['Alkaline шүлтлэг шүүлтүүр', '2+ ш захиалгад хүргэлт үнэгүй', 'Оригинал сэлбэг'],
  },
  {
    id: 'nm-498581',
    sku: 'NM-FILTER-ST',
    name: 'Nature Water Filter ST (Запас шүүлтүүр)',
    brand: 'Nature',
    categoryId: 'replacement-filters',
    priceMnt: 30000,
    imageUrl: 'https://cdn.zochil.shop/20abb93a-5f0a-4417-b732-9e5f7bf84a75.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/20abb93a-5f0a-4417-b732-9e5f7bf84a75.jpg',
      'https://cdn.zochil.shop/5cc72ac1-b9d8-45c2-a070-4e1c5e36a94b.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Nature ус цэвэршүүлэгчийн стандарт запас шүүлтүүр. 2+ ширхэг авбал УБ дотор хүргэлт үнэгүй.',
    specs: ['Стандарт цэвэршүүлэх шүүлтүүр', '2+ ш захиалгад хүргэлт үнэгүй', 'Солиход хялбар'],
  },
  {
    id: 'nm-372955',
    sku: 'SM-PORTABLE-REFILL',
    name: 'SIEMENS - Зөөврийн запаас шүүлтүүр',
    brand: 'Siemens',
    categoryId: 'replacement-filters',
    priceMnt: 30000,
    imageUrl: 'https://cdn.zochil.shop/49b967df-39e0-4121-8e14-eb62fee53c6f.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/49b967df-39e0-4121-8e14-eb62fee53c6f.jpg',
      'https://cdn.zochil.shop/081fcf2b-a7a2-4463-8445-ca54953afa70.jpg',
      'https://cdn.zochil.shop/adacbe32-468a-43af-b41e-269918eb9af0.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Siemens зөөврийн ус цэвэршүүлэгчийн оригинал солих шүүлтүүр. 2+ ширхэг авбал УБ дотор хүргэлт үнэгүй.',
    specs: ['Siemens зөөврийн саванд таарна', '2+ ш захиалгад хүргэлт үнэгүй', 'Идэвхжүүлсэн нүүрстэй'],
  },
  {
    id: 'nm-529208',
    sku: 'SM-ZN-LARGE',
    name: 'SIEMENS - Цайртай том запас шүүлтүүр',
    brand: 'Siemens',
    categoryId: 'replacement-filters',
    priceMnt: 27000,
    imageUrl: 'https://cdn.zochil.shop/9e25ee05-658d-4b11-892f-52de1f727e75.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/9e25ee05-658d-4b11-892f-52de1f727e75.jpg',
      'https://cdn.zochil.shop/3c028763-f6d6-42de-894b-66b40dfef9f7.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Siemens цайртай цоргоны цэвэршүүлэгчийн том хэмжээтэй запас шүүлтүүр.',
    specs: ['Цайртай шүүлтүүр', '2+ ш захиалгад хүргэлт үнэгүй', 'Урт эдэлгээтэй'],
  },
  {
    id: 'nm-529209',
    sku: 'SM-STD-SMALL',
    name: 'SIEMENS - Энгийн жижиг запас шүүлтүүр',
    brand: 'Siemens',
    categoryId: 'replacement-filters',
    priceMnt: 25000,
    imageUrl: 'https://cdn.zochil.shop/5020edac-8d37-4c5a-845e-c7eaded32df4.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/5020edac-8d37-4c5a-845e-c7eaded32df4.jpg',
      'https://cdn.zochil.shop/a62a7873-bba1-46f5-be58-e111070b702f.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Siemens крантны болон жижиг загварын ус цэвэршүүлэгчийн энгийн запас шүүлтүүр.',
    specs: ['Крантны загварт таарна', '2+ ш захиалгад хүргэлт үнэгүй', 'Хурдан солигдоно'],
  },
  {
    id: 'nm-372950',
    sku: 'SM-SHOWER-REFILL',
    name: 'SIEMENS - Шүршүүрийн запаас шүүлтүүр',
    brand: 'Siemens',
    categoryId: 'replacement-filters',
    priceMnt: 25000,
    imageUrl: 'https://cdn.zochil.shop/78233f18-9a14-4449-b927-561b21ec98f9.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/78233f18-9a14-4449-b927-561b21ec98f9.jpg',
      'https://cdn.zochil.shop/b514c7ef-1a33-49ef-aab2-08d5652929f9.jpg',
      'https://cdn.zochil.shop/663b631a-f3f7-460f-85c3-5afcc707d1c9.jpg',
    ],
    isReplacementFilter: true,
    shortDescription:
      'Шүршүүрийн уснаас хлор, зэв шүүж арьс, үсийг хамгаалах Siemens шүршүүрийн запаас шүүлтүүр.',
    specs: ['Арьс, үсэнд ээлтэй шүүлт', '2+ ш захиалгад хүргэлт үнэгүй', 'Бүх Siemens шүршүүрт таарна'],
  },
  {
    id: 'nm-482878',
    sku: 'NM-SERVICE',
    name: 'Засвар суурилуулалт, сэлбэг',
    brand: 'Nature Service',
    categoryId: 'service',
    priceMnt: 10000,
    imageUrl: 'https://cdn.zochil.shop/b35b60b7-b09d-434f-a16a-49821aefc618.jpg',
    galleryUrls: [
      'https://cdn.zochil.shop/b35b60b7-b09d-434f-a16a-49821aefc618.jpg',
    ],
    badge: 'Үйлчилгээ',
    shortDescription:
      'Ус цэвэршүүлэгч суурилуулах, шүүлтүүр солих, оношилгоо болон сэлбэгийн дуудлагын үйлчилгээ.',
    specs: ['Мэргэжлийн инженер', 'Улаанбаатар хот дотор дуудлагаар', 'Утас: 7777-0408'],
  },
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
