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
interface CafePage {
  items: Cafe[];
  totalPages: number;
}

export const PAGE_SIZE = 4;

// Giả lập máy chủ gửi danh sách theo từng trang (4 quán/trang)
export async function fetchCafesPage(page: number): Promise<CafePage> {
  await wait(700);
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: CAFES.slice(start, start + PAGE_SIZE),
    totalPages: Math.ceil(CAFES.length / PAGE_SIZE),
  };
}