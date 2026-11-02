import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 200 },
    { duration: '1m', target: 500 },
    { duration: '2m', target: 1000 },
    { duration: '2m', target: 1000 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.001'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export default function () {
  const resHome = http.get(`${BASE_URL}/`);
  check(resHome, {
    'Trang chủ HTTP 200': (r) => r.status === 200,
    'Trang chủ phản hồi < 300ms': (r) => r.timings.duration < 300,
  });

  sleep(1);

  const resCatalog = http.get(`${BASE_URL}/products`);
  check(resCatalog, {
    'Catalog HTTP 200': (r) => r.status === 200,
  });

  sleep(1);

  const resDetail = http.get(`${BASE_URL}/products/durian-fd`);
  check(resDetail, {
    'PDP Durian HTTP 200': (r) => r.status === 200,
  });

  sleep(2);
}
