/*
 * 상품 목록 — 새 상품을 추가하려면 아래 형식으로 한 덩어리를 복사해 붙여 넣으세요.
 *
 *  id            : 영문/숫자 고유값
 *  name / nameEn : 상품명 (한국어 / 영어 — 해외 구매자에게 영어로 보입니다)
 *  category      : "food" | "md" | "craft" | "goods" 중 하나 (아래 CATEGORIES 참고)
 *  price         : 국내 판매가(원, 숫자). 모르면 null → "가격 준비 중"
 *  priceFrom     : true 면 가격 뒤에 "부터"를 붙입니다 (맛이나 구성에 따라 값이 다를 때)
 *  priceUsd      : 해외 판매가(USD, 숫자). null 이면 해외 구매 버튼이 숨겨집니다
 *  international : 해외 배송 가능 여부. 냉장/냉동 식품 등은 false 로 두세요
 *  image         : 이미지 경로 (assets/img/... 또는 전체 URL)
 *  imwebUrl      : 아임웹 상품 상세 페이지 주소. 비워 두면 쇼핑몰 메인으로 연결
 *  smartstoreUrl : 네이버 스마트스토어 주소 (선택). 넣으면 구매 버튼이 스마트스토어로 바로 연결됩니다 (imwebUrl 이 있으면 아임웹이 우선)
 *  maker/makerEn : 만든 사람/공동체 소개 한 줄
 *  badge         : "BEST", "NEW" 등 (선택)
 *  soldOut       : true 면 품절 표시
 *  comingSoon    : true 면 "준비 중" 표시 (구매 버튼 비활성)
 *
 *  상세 페이지(product.html?id=상품id)에 쓰는 항목 — 모두 선택
 *  images        : 사진 여러 장 ["경로1", "경로2"]. 없으면 image 한 장만 보입니다
 *  options       : 옵션 [{ name: "2인분", price: 9900 }, { name: "4인분", price: 17900, soldOut: true }]
 *                  옵션 price 가 있으면 그 값이 판매가가 됩니다
 *  shippingKrw   : 국내 배송비(원). 0 이면 무료, null 이면 "주문 확인 후 안내"
 *  freeShippingOver : 이 금액 이상이면 무료 배송 (원, 선택)
 *  description   : 상품 설명 문단 ["첫 문단", "둘째 문단"]
 *  info          : 표로 보일 정보 [{ label: "구성", text: "..." }, { label: "보관", text: "..." }]
 *                  text 가 비어 있는 줄은 보이지 않습니다
 */
window.CATEGORIES = [
  { id: "all", label: "전체", en: "All" },
  { id: "food", label: "푸드", en: "Food" },
  { id: "md", label: "MD 구성품", en: "MD" },
  { id: "craft", label: "핸드메이드", en: "Handmade" },
  { id: "goods", label: "굿즈", en: "Goods" }
];

window.PRODUCTS = [
  {
    id: "itaewon-rabokki",
    name: "이태원라볶이 밀키트",
    nameEn: "Itaewon Rabokki Meal Kit",
    category: "food",
    price: 3900, // 가장 싼 맛 기준 (2026-12-23 스마트스토어 화면)
    priceFrom: true, // "3,900원부터"로 표시
    priceUsd: null, // 식품은 해외 배송 규정 확인 전까지 해외 판매 안 함
    international: false,
    image: "assets/img/products/rabokki-original-egg.jpg",
    imwebUrl: "",
    smartstoreUrl: "https://smartstore.naver.com/rabboggikit",
    maker: "이주여성들이 직접 만드는 바라카의 첫 소셜벤처 상품",
    makerEn: "Our first social venture, made by migrant women",
    badge: "BEST",
    soldOut: false,
    comingSoon: false,
    // ↓ 스마트스토어 상품 정보를 받으면 채웁니다
    images: [
      "assets/img/products/rabokki-original-egg.jpg",
      "assets/img/products/rabokki-original.jpg",
      "assets/img/products/rabokki-jjajang.jpg",
      "assets/img/products/rabokki-carbonara.jpg"
    ],
    options: [],
    shippingKrw: null,
    description: [],
    info: [
      { label: "오리지널맛", text: "3,900원" },
      { label: "짜장맛", text: "3,900원" },
      { label: "불닭 까르보나맛", text: "4,500원" },
      { label: "배송비", text: "3,000원" },
      { label: "구성", text: "" },
      { label: "중량", text: "" },
      { label: "조리 방법", text: "" },
      { label: "보관 방법", text: "" },
      { label: "원재료", text: "" },
      { label: "알레르기", text: "" }
    ]
  },
  // ↓ MD 구성품: 제안서(2026년 12월) 1쪽의 상품. 가격과 제조가 정해지면 price 를 넣고 comingSoon 을 false 로 바꿉니다
  {
    id: "tetrapod-keyring",
    name: "테트라포드 키링 ‘기대’",
    nameEn: "Tetrapod Keyring",
    category: "md",
    price: null,
    priceUsd: null,
    international: false,
    image: "assets/img/product-tetrapod.svg",
    imwebUrl: "",
    maker: "서로 기대면 파도도 견딜 수 있습니다",
    makerEn: "Leaning on each other, we can stand the waves",
    soldOut: false,
    comingSoon: true,
    shippingKrw: null,
    description: [
      "테트라포드는 여럿이 맞물려 파도를 막습니다. 낯선 동네에서 서로 기대어 살아가는 바라카의 엄마와 아이들을 닮았습니다.",
      "‘기대’라는 이름에는 서로 기댄다는 뜻과 내일을 기대한다는 뜻을 함께 담았습니다. 이름과 모양은 준비하면서 바뀔 수 있습니다."
    ]
  },
  {
    id: "jerky",
    name: "육포 ‘곁’",
    nameEn: "Jerky (working name)",
    category: "md",
    price: null,
    priceUsd: null, // 식품은 해외 판매 안 함
    international: false,
    image: "assets/img/product-jerky.svg",
    imwebUrl: "",
    maker: "소포장과 선물세트로 준비하고 있습니다",
    makerEn: "Small packs and gift sets, in preparation",
    soldOut: false,
    comingSoon: true,
    shippingKrw: null,
    // 이름은 가칭입니다. 원료, 원산지, 할랄 여부는 확정된 뒤에만 적습니다
    description: [
      "곁에 있는 사람과 나눠 먹는 육포라는 뜻을 담았습니다. ‘곁’은 가칭이라 준비하면서 바뀔 수 있습니다.",
      "나눠 먹기 좋은 소포장과 선물세트로 준비하고 있습니다. 원재료와 표시 사항은 판매를 시작할 때 안내합니다."
    ]
  },
  {
    id: "najeon-craft",
    name: "자개 소품",
    nameEn: "Mother-of-Pearl Craft",
    category: "md",
    price: null,
    priceUsd: null,
    international: false,
    image: "assets/img/product-najeon.svg",
    imwebUrl: "",
    maker: "수업에서 배워 만드는 작품입니다",
    makerEn: "Handmade in class",
    soldOut: false,
    comingSoon: true,
    shippingKrw: null,
    description: ["수업에서 배워 만든 자개 작품을 조금씩 판매할 예정입니다."]
  },
  {
    id: "handmade-pouch",
    name: "세계 패브릭 파우치",
    nameEn: "World Fabric Pouch",
    category: "craft",
    price: 18000,
    priceUsd: 14,
    international: true,
    image: "assets/img/product-pouch.svg",
    imwebUrl: "",
    maker: "이주여성 공방에서 한 땀씩 만드는 핸드메이드 (예시 상품)",
    makerEn: "Handmade stitch by stitch at our migrant women's workshop (sample)",
    badge: "NEW",
    soldOut: false,
    comingSoon: true
  },
  {
    id: "library-ecobag",
    name: "바라카작은도서관 에코백",
    nameEn: "Baraka Little Library Eco Bag",
    category: "goods",
    price: 22000,
    priceUsd: 17,
    international: true,
    image: "assets/img/product-ecobag.svg",
    imwebUrl: "",
    maker: "판매 수익은 아이들의 배움 프로그램에 쓰입니다 (예시 상품)",
    makerEn: "Proceeds support children's learning programs (sample)",
    badge: "",
    soldOut: false,
    comingSoon: true
  }
];
