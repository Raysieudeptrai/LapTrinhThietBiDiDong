import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Giả lập gọi API mạng (sau này có thể thay bằng fetch)
export async function fetchCafes(): Promise<Cafe[]> {
  await wait(900);
  // Bỏ comment dòng dưới để test màn hình báo lỗi:
  // throw new Error('Mất mạng');
  return CAFES;
}