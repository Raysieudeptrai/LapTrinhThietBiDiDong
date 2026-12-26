export interface BookingForm {
  name: string;
  phone: string;
  when: Date;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
}

export function validateBooking({ name, phone, when }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).';
  }

  if (!/^0\d{9}$/.test(phone.trim())) {
    errors.phone = 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.';
  }

  // Cho phép lệch 1 phút so với hiện tại
  if (when.getTime() < Date.now() - 60 * 1000) {
    errors.when = 'Thời gian đặt bàn không được ở trong quá khứ.';
  }

  return errors;
}