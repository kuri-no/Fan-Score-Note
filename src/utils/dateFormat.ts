import { format } from '@formkit/tempo';

export const formatDate = (date: Date, formatStr = 'YYYY.MM.DD HH:mm') => {
  return format({ date, format: formatStr, tz: 'Asia/Tokyo', locale: 'ja' });
};
