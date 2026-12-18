/*
 * 새 달 프로모션 내용 양식
 * 사용: months/_template 폴더를 복사해 months/2027-01 처럼 연-월 이름으로 바꾸고,
 *  1) 아래 "【수정】" 이 붙은 글자를 새 달 내용으로 고치고(【수정】 글자도 지움)
 *  2) month 를 "2027-01" 처럼 폴더 이름과 같게 쓰고
 *  3) images 폴더에 이미지를 넣은 뒤
 *  4) 주소 끝에 ?m=2027-01&check=1 을 붙여 점검합니다.
 * 표(rows)는 예시 2줄만 있습니다. 같은 모양으로 줄을 늘려 쓰세요.
 * 따옴표(") 안의 글자만 바꾸고 쉼표·괄호는 지우지 마세요.
 * 시즌 장식이 필요하면 themeFiles: { css: ["theme.css"], js: ["theme.js"] } 를 추가하고 그 파일을 같은 폴더에 두세요.
 */
window.PROMO = {
  "month": "YYYY-MM",
  "title": "【수정】12월 하모니렌트카 고객 프로모션",
  "description": "【수정】2026년 12월 차량별 특별 프로모션 및 보증금 안내",
  "themeColor": "#a50d19",
  "header": {
    "dateLabel": "【수정】2026 DECEMBER",
    "badge": "【수정】CHRISTMAS SPECIAL"
  },
  "hero": {
    "eyebrow": "【수정】HARMONY HOLIDAY COLLECTION",
    "sub": "【수정】WINTER 2026 · DECEMBER",
    "image": {
      "pc": "hero-pc.png",
      "mobile": "hero-m.png",
      "alt": "【수정】12월 메인 프로모션: 전 차종 특별 할인, 12월의 선물, 보증금 최대 80만원 할인"
    },
    "bottomTitle": "【수정】12월의 특별한 선물, 하모니렌트카와 함께",
    "bottomText": "【수정】아래 차량별 이미지에서 혜택을 확인해 주세요"
  },
  "divider": "【수정】CHRISTMAS EDITION",
  "quicklinks": [
    {
      "href": "#featured",
      "label": "【수정】신차 특별 혜택",
      "icon": "✦"
    },
    {
      "href": "#tucson-card",
      "label": "【수정】투싼 프로모션",
      "icon": "❄"
    },
    {
      "href": "#additional",
      "label": "【수정】추가납입 혜택",
      "icon": "✧"
    },
    {
      "href": "#newcar-special",
      "label": "【수정】신차 월 최대 10만원 할인",
      "icon": "✦"
    }
  ],
  "featured": {
    "kicker": "【수정】HOLIDAY BENEFITS · 01",
    "title": "【수정】이달의 메인 프로모션",
    "desc": "【수정】투싼 · 쏘나타 · 아반떼 12월 특별 혜택",
    "cards": [
      {
        "id": "tucson-card",
        "layout": "wide",
        "brand": {
          "icon": "✦",
          "name": "【수정】HARMONY HOLIDAY COLLECTION",
          "small": "【수정】DECEMBER SPECIAL"
        },
        "headerLabel": "【수정】12월 홀리데이 컬렉션 디 올 뉴 투싼 12월 특별 혜택",
        "titleHtml": "【수정】디 올 뉴 <strong>투싼</strong>",
        "car": "【수정】상담신청 창에 보일 차종명(홍보 문구 빼고)",
        "chip": "【수정】12월 특별 혜택",
        "image": {
          "pc": "tucson-pc.png",
          "mobile": "tucson-m.png",
          "alt": "【수정】디 올 뉴 투싼 12월 프로모션: 보증금 100만원, 월 렌트료 83.6만원부터"
        },
        "footerLeft": "【수정】투싼 12월 혜택",
        "footerRight": "【수정】상세 내용은 이미지 참조"
      },
      {
        "layout": "square",
        "tone": "green",
        "kicker": "【수정】DECEMBER SPECIAL",
        "title": "【수정】2027 쏘나타",
        "car": "【수정】상담신청 창에 보일 차종명(홍보 문구 빼고)",
        "chip": "【수정】12월 특별 혜택",
        "image": {
          "pc": "sonata.png",
          "alt": "【수정】2027 쏘나타 12월 프로모션 안내 이미지"
        },
        "footerLeft": "【수정】쏘나타 프로모션 조건",
        "footerRight": "【수정】상세 내용은 이미지 참조"
      },
      {
        "layout": "square",
        "tone": "pink",
        "kicker": "【수정】DECEMBER SPECIAL",
        "title": "【수정】아반떼 특가",
        "car": "【수정】상담신청 창에 보일 차종명(홍보 문구 빼고)",
        "chip": "【수정】신차 · 중고",
        "image": {
          "pc": "avante.png",
          "alt": "【수정】아반떼 12월 프로모션: 신차 중고 보증금 동일, 월 렌트료 안내"
        },
        "footerLeft": "【수정】아반떼 신차·중고 혜택",
        "footerRight": "【수정】상세 내용은 이미지 참조"
      }
    ]
  },
  "newcar": {
    "id": "newcar-special",
    "titleId": "newcar-title",
    "image": {
      "pc": "newcar-pc.webp",
      "mobile": "newcar-m.webp",
      "alt": "【수정】하모니가 준비한 두 번째 크리스마스 선물, 신차 월 대여료 최대 10만원 할인, 투싼 및 팰리세이드"
    },
    "overline": "【수정】DECEMBER NEW CAR SPECIAL",
    "title": "【수정】신차 차종별 할인금액 안내",
    "lines": [
      "【수정】총 {n}개 할인 항목(차종·트림·연식 기준) · 차량별 할인금액 상이",
      "【수정】신차 동반차 48개월 전 차종 (필랑트·테슬라 제외) · 2026년 12월 31일(목) 계약 건까지"
    ],
    "highlights": [
      {
        "label": "【수정】투싼",
        "value": "【수정】월 70,000원 할인"
      },
      {
        "label": "【수정】팰리세이드 HEV",
        "value": "【수정】월 100,000원 할인"
      }
    ],
    "toggleLabel": "【수정】전체 {n}개 할인 항목 확인하기",
    "searchPlaceholder": "【수정】차종 검색 (예: 투싼, 그랜저)",
    "countLabel": "【수정】{n}개 할인 항목",
    "tableNote": "【수정】※ 대수 및 금액은 제공 자료 기준이며 실시간 재고가 아닙니다. 모바일에서는 표를 좌우로 스크롤할 수 있습니다.",
    "bottomNote": "【수정】※ 보증금·약정 조건은 기존과 동일합니다. 차종별 실제 적용 금액은 상담 시 확인해 주세요. 재고 한정으로 차량 소진 시 조기 종료될 수 있습니다.",
    "makers": [
      "현대",
      "기아",
      "제네시스",
      "BYD"
    ],
    "rows": [
      [
        "【수정】현대",
        "【수정】더 뉴 그랜저 HEV(GN7) 가솔린 1.6 하이브리드 프리미엄 2027 년형",
        6,
        "【수정】41,000~43,000원",
        "【수정】1,115,000~1,181,000원",
        "【수정】1,074,000~1,138,000원"
      ],
      [
        "【수정】현대",
        "【수정】더 뉴 그랜저(GN7) LPG 3.5 일반판매용 프리미엄 2027 년형",
        8,
        "【수정】18,000~19,000원",
        "【수정】1,054,000~1,092,000원",
        "【수정】1,035,000~1,073,000원"
      ]
    ]
  },
  "rerent": {
    "image": {
      "pc": "rerent-pc.webp",
      "mobile": "rerent-m.webp",
      "width": 1400,
      "height": 580,
      "alt": "【수정】12월 중고렌트 월 최대 20만원 할인. 경차 제외 전 차종 적용. 기존 월 렌트료 대비 할인, 차종별 할인 금액 상이."
    },
    "label": "【수정】12월 중고렌트 월 최대 20만원 할인 안내"
  },
  "deposit": {
    "overline": "【수정】DECEMBER DEPOSIT GUIDE",
    "countLabel": "【수정】테슬라 제외 · 총 {n}개 차종",
    "title": "【수정】12월 차종별 보증금 안내",
    "lead": "【수정】원하는 차량의 일반 보증금을 확인하세요. 신차와 재렌트 금액을 나란히 비교할 수 있습니다.",
    "featured": [
      {
        "label": "【수정】경형 · 신차 보증금",
        "name": "【수정】레이 · 모닝 · 캐스퍼",
        "amount": "【수정】50만원"
      },
      {
        "label": "【수정】소형 SUV · 신차 보증금",
        "name": "【수정】셀토스 · 코나",
        "amount": "【수정】70만원"
      },
      {
        "label": "【수정】중형 · 신차 보증금",
        "name": "【수정】K5 · 쏘나타",
        "amount": "【수정】70만원"
      },
      {
        "label": "【수정】준중형 SUV · 신차 보증금",
        "name": "【수정】스포티지 · 투싼",
        "amount": "【수정】100만원"
      }
    ],
    "toggleLabel": "【수정】전체 {n}개 차종 보증금 확인하기",
    "toggleLabelOpen": "전체 보증금 목록 접기",
    "searchPlaceholder": "【수정】차종 검색 (예: 그랜저, EV4)",
    "caveats": [
      "【수정】※ 적용 대상: 2026년 12월 1일~31일 계약분 · 금액 단위: 만원 · 차종별 일반 보증금 기준",
      "【수정】※ 상단의 차량별 특별 프로모션 조건과 다를 수 있습니다. 계약 전 적용 조건을 확인해 주세요."
    ],
    "rows": [
      [
        "【수정】경형",
        "【수정】레이",
        50,
        50,
        "【수정】"
      ],
      [
        "【수정】경형",
        "【수정】모닝",
        50,
        50,
        "【수정】"
      ]
    ]
  },
  "extra": {
    "kicker": "【수정】MORE BENEFITS",
    "title": "【수정】보증금 추가납입 혜택",
    "desc": "【수정】추가 혜택 안내",
    "ornament": "✦",
    "image": {
      "pc": "extra-pc.png",
      "mobile": "extra-m.png",
      "alt": "【수정】12월 보증금 추가납입 혜택: 100만원 추가납입 시 월 대여료 15,000원 인하, 50만원 추가납입 시 월 대여료 7,000원 인하, 약 1.5% 할인율 적용"
    }
  },
  "consult": {
    "cars": []
  },
  "notice": "【수정】프로모션의 적용 조건 및 혜택은 차량 및 계약 조건에 따라 달라질 수 있습니다. 최종 조건은 계약 전 확인해 주세요.",
  "footer": {
    "left": "【수정】HARMONY RENTCAR · 2026 CHRISTMAS COLLECTION",
    "right": "【수정】12월 차량별 혜택은 실제 계약 조건을 확인해 주세요"
  }
};
