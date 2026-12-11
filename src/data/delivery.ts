export type DeliveryZoneId = 'ub-central' | 'ub-outer' | 'regional' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  freeEligible: boolean;
  description: string;
}

export interface DeliveryCartLine {
  quantity: number;
  isReplacementFilter?: boolean;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-central',
    name: 'Улаанбаатар (Үндсэн бүс)',
    eta: '24–48 цагийн дотор',
    feeMnt: 5000,
    freeEligible: true,
    description:
      'Төхөөрөмж эсвэл 2+ ш запас шүүлтүүр захиалбал үнэгүй. 1 ш запас шүүлтүүрт 5,000₮.',
  },
  {
    id: 'ub-outer',
    name: 'Улаанбаатар (Захын бүс)',
    eta: '24–48 цагийн дотор',
    feeMnt: 8000,
    freeEligible: true,
    description:
      'Налайх, Нисэх, Яармаг, зуслангийн бүс. Төхөөрөмж эсвэл 2+ ш шүүлтүүрт үнэгүй.',
  },
  {
    id: 'regional',
    name: 'Орон нутаг (21 аймаг)',
    eta: '2–4 ажлын өдөр',
    feeMnt: 10000,
    freeEligible: false,
    description: 'Орон нутгийн шуудан болон унаанд хүлээлгэн өгнө.',
  },
  {
    id: 'pickup',
    name: 'Оффисоос өөрөө авах',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    freeEligible: true,
    description: 'БГД 1-р хороо, Газар бизнес төв 4 давхар 401 тоот (7777-0408).',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга Nature Mongolia системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay төлбөр болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'Агуулахаас шалгаж савлаж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

/**
 * Nature Mongolia free-delivery rule:
 * - Ordering 1 replacement filter only -> incurs UB delivery fee (5,000 MNT central / 8,000 MNT outer)
 * - Ordering 2+ replacement filters OR any purifier/heater/device -> FREE UB delivery
 */
export function qualifiesForFreeUbDelivery(lines: DeliveryCartLine[]): boolean {
  if (lines.length === 0) return false;
  const hasNonFilterItem = lines.some((l) => !l.isReplacementFilter && l.quantity > 0);
  if (hasNonFilterItem) return true;
  const totalFilterQty = lines.reduce(
    (sum, l) => sum + (l.isReplacementFilter ? l.quantity : 0),
    0,
  );
  return totalFilterQty >= 2;
}

export function calculateDeliveryFee(
  zoneId: DeliveryZoneId,
  lines: DeliveryCartLine[],
): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return 5000;
  if (zone.feeMnt === 0) return 0;
  if (zone.freeEligible && qualifiesForFreeUbDelivery(lines)) return 0;
  return zone.feeMnt;
}
