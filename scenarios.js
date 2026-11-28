// 자동 생성 파일: node build-scenarios.js 로 다시 만드세요. 원본은 scenarios/*.json
window.PATCH_SCENARIOS = [
 {
  "id": "nw-security-ops",
  "title": "경계 보안 장비 업데이트 3건",
  "ncs": "네트워크 보안 운영",
  "job": "NW운영",
  "summary": "본사 인터넷 경계의 방화벽(이중화), IPS, 원격근무용 VPN 게이트웨이에 제조사 공지 3건이 같은 주에 들어왔다. 업무 시간은 평일 09–18시이며 야간·주말 점검 창을 쓸 수 있다.",
  "env": {
   "service": "본사 인터넷 접속·원격근무 VPN",
   "hours": "평일 09–18시 업무, 야간·주말 점검 가능",
   "contacts": "정보보안팀, 네트워크팀, 원격근무 사용자"
  },
  "advisories": [
   {
    "id": "VA-2026-1101",
    "vendor": "가상 제조사 A",
    "product": "경계 방화벽 FW-A (HA 2대)",
    "kind": "firmware",
    "from": "9.1.3",
    "to": "9.1.5",
    "title": "관리 웹 인터페이스 인증 우회 취약점 수정",
    "detail": "인증 없이 관리 웹 인터페이스에 접근할 수 있는 취약점. 제조사는 실제 공격에 악용된 사례를 확인했다고 공지했다.",
    "cvss": 9.8,
    "exploited": true,
    "exposure": "external",
    "restart": "reboot",
    "ha": true,
    "bypass": false,
    "testbed": true,
    "serviceAffecting": true,
    "downtimeMin": 20,
    "failRate": 0.3,
    "failure": {
     "symptom": "먼저 업데이트한 대기 장비가 HA 동기화에 실패함. 운영 장비가 트래픽을 처리해 서비스는 유지되지만 이중화가 깨진 상태",
     "log": [
      "fw-a2: firmware 9.1.5 boot complete",
      "fw-a2: HA sync ERROR - config version mismatch (9.1.3 schema)",
      "monitor: HA 상태 단일 운영 (이중화 상실)"
     ]
    }
   },
   {
    "id": "VA-2026-1102",
    "vendor": "가상 제조사 B",
    "product": "인라인 IPS IPS-B",
    "kind": "signature",
    "from": "SIG-2026.47",
    "to": "SIG-2026.48",
    "title": "주간 정기 시그니처 업데이트",
    "detail": "새 웹 공격 패턴 37개 추가, 오탐이 보고된 패턴 2개 수정. 엔진 재시작 없이 적용된다.",
    "cvss": null,
    "baseLevel": "보통",
    "exploited": false,
    "exposure": "external",
    "restart": "none",
    "ha": false,
    "bypass": true,
    "testbed": false,
    "serviceAffecting": true,
    "downtimeMin": 0,
    "failRate": 0.15,
    "failure": {
     "symptom": "새 패턴 하나가 사내 그룹웨어 업로드 요청을 공격으로 판단해 차단함(오탐)",
     "log": [
      "ips-b: signature SIG-2026.48 loaded (1,214 rules)",
      "ips-b: DROP rule 2026-48-0019 http.post 10.10.20.15 -> 10.10.30.8:443",
      "helpdesk: 그룹웨어 파일 업로드 실패 문의 5건"
     ]
    }
   },
   {
    "id": "VA-2026-1103",
    "vendor": "가상 제조사 C",
    "product": "원격근무 VPN 게이트웨이 VPN-C (단일)",
    "kind": "firmware",
    "from": "4.2.0",
    "to": "4.2.2",
    "title": "SSL VPN 포털 정보 노출 취약점 수정",
    "detail": "조작한 요청으로 포털 일부 설정 정보를 읽을 수 있는 취약점. 악용 사례는 공지되지 않았다.",
    "cvss": 6.5,
    "exploited": false,
    "exposure": "external",
    "restart": "reboot",
    "ha": false,
    "bypass": false,
    "testbed": false,
    "serviceAffecting": true,
    "downtimeMin": 25,
    "failRate": 0.25,
    "failure": {
     "symptom": "재부팅 후 인증 서버(RADIUS) 연동 설정이 초기화되어 VPN 로그인이 모두 실패함",
     "log": [
      "vpn-c: firmware 4.2.2 boot complete",
      "vpn-c: auth server 'radius-01' not found",
      "monitor: VPN 로그인 점검 실패"
     ]
    }
   }
  ],
  "_file": "scenarios/nw-security-ops.json"
 },
 {
  "id": "sys-security-ops-ips24",
  "title": "24시간 운영 IPS 업데이트",
  "ncs": "시스템 보안 운영",
  "job": "시스템운영",
  "summary": "쇼핑몰 서비스 앞단의 인라인 IPS는 24시간 운영되어 업무 외 시간이 따로 없다. 장비는 1대이며 하드웨어 바이패스(장애 시 트래픽을 검사 없이 통과)를 지원한다. 관리 콘솔 서버는 트래픽 경로 밖에 있다.",
  "env": {
   "service": "온라인 쇼핑몰(24시간)",
   "hours": "24시간 운영, 트래픽 최저 시간대 03–05시",
   "contacts": "보안관제팀, 서비스 운영팀, 고객센터"
  },
  "windows": [
   "즉시 (서비스 운영 중)",
   "당일 트래픽 최저 시간대 (03:00–05:00, 바이패스 준비)",
   "이번 주 정기 점검 창 (수 03:00–05:00)",
   "월간 정기 점검 창 (매월 둘째 주 수 03:00–05:00)"
  ],
  "advisories": [
   {
    "id": "VA-2026-2201",
    "vendor": "가상 제조사 D",
    "product": "인라인 IPS IPS-D (단일, 바이패스 지원)",
    "kind": "firmware",
    "from": "7.0.8",
    "to": "7.0.10",
    "title": "탐지 엔진 서비스 거부 취약점 수정",
    "detail": "조작한 패킷을 처리하면 탐지 엔진이 재시작되는 취약점. 악용 사례는 공지되지 않았다. 적용에 재부팅이 필요하다.",
    "cvss": 7.5,
    "exploited": false,
    "exposure": "external",
    "restart": "reboot",
    "ha": false,
    "bypass": true,
    "testbed": false,
    "serviceAffecting": true,
    "downtimeMin": 15,
    "failRate": 0.3,
    "failure": {
     "symptom": "재부팅 후 탐지 엔진이 기동하지 않아 바이패스 상태가 계속됨(트래픽은 흐르지만 검사 없음)",
     "log": [
      "ips-d: firmware 7.0.10 boot complete",
      "ips-d: engine start FAILED (license module)",
      "ips-d: hardware bypass ACTIVE - inspection disabled"
     ]
    }
   },
   {
    "id": "VA-2026-2202",
    "vendor": "가상 제조사 D",
    "product": "인라인 IPS IPS-D",
    "kind": "signature",
    "from": "SIG-7.2611",
    "to": "SIG-7.2612",
    "title": "긴급 시그니처 업데이트 (웹 프레임워크 원격 코드 실행 공격 탐지)",
    "detail": "실제 공격이 확인된 웹 프레임워크 취약점을 노리는 요청 패턴을 탐지한다. 엔진 재시작 없이 적용된다.",
    "cvss": null,
    "baseLevel": "높음",
    "exploited": true,
    "exposure": "external",
    "restart": "none",
    "ha": false,
    "bypass": true,
    "testbed": false,
    "serviceAffecting": true,
    "downtimeMin": 0,
    "failRate": 0.15,
    "failure": {
     "symptom": "새 패턴이 결제 대행사 콜백 요청 일부를 차단함(오탐)",
     "log": [
      "ips-d: signature SIG-7.2612 loaded",
      "ips-d: DROP rule 7-2612-004 http.post 198.51.100.24 -> 10.20.0.10:443",
      "monitor: 결제 완료 콜백 실패율 12%"
     ]
    }
   },
   {
    "id": "VA-2026-2203",
    "vendor": "가상 제조사 E",
    "product": "IPS 관리 콘솔 서버 (Linux, 관리망)",
    "kind": "os",
    "from": "커널 6.1.0-21",
    "to": "커널 6.1.0-23",
    "title": "커널 로컬 권한 상승 취약점 수정",
    "detail": "로컬 사용자가 root 권한을 얻을 수 있는 취약점. 서버는 관리망에서만 접근된다. 적용에 재부팅이 필요하다.",
    "cvss": 7.8,
    "exploited": false,
    "exposure": "internal",
    "restart": "reboot",
    "ha": false,
    "bypass": false,
    "testbed": false,
    "serviceAffecting": false,
    "downtimeMin": 10,
    "failRate": 0.2,
    "failure": {
     "symptom": "재부팅 후 콘솔 웹 서비스가 기동하지 않아 IPS 이벤트 조회·정책 배포가 불가함",
     "log": [
      "console: kernel 6.1.0-23 boot complete",
      "console: ips-console.service failed (module version mismatch)",
      "soc: 관리 콘솔 접속 불가"
     ]
    }
   }
  ],
  "_file": "scenarios/sys-security-ops-ips24.json"
 }
];
