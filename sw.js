// 설치 조건용 최소 서비스워커: 캐시하지 않고 그대로 네트워크로 보냄 (항상 최신 화면)
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
