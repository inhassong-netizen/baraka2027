/*
 * 사이트 전체 설정 — 대부분의 수정은 이 파일에서만 하면 됩니다.
 * (전화번호·사업자 정보·아임웹 주소 등)
 */
window.SITE = {
  name: "바라카",
  nameEn: "BARAKA",
  fullName: "바라카작은도서관",
  tagline: "이주배경 엄마와 아이들이 함께하는 배움터",

  // 아임웹 쇼핑몰 주소 (예: https://shop.barakakorea.com 또는 https://barakakorea.imweb.me)
  // 아임웹 사이트를 만든 뒤 실제 주소로 바꿔 주세요.
  shopUrl: "https://shop.barakakorea.com",

  // 해외 결제(PayPal) 설정
  //  clientId : PayPal 개발자 대시보드(developer.paypal.com) > Apps & Credentials 의 "Client ID"
  //             처음엔 Sandbox(테스트) Client ID로 시험하고, 확인 후 Live Client ID로 교체하세요.
  //             Client ID는 공개되어도 되는 값입니다. Secret은 절대 여기에 넣지 마세요.
  //  intlShippingUsd : 해외 배송비(주문 1건당, USD)
  paypal: {
    clientId: "",
    currency: "USD",
    intlShippingUsd: 15
  },

  // 활동 사진 폴더. HTML의 data-img="파일명" 이 이 폴더에서 사진을 불러옵니다.
  imgBase: "assets/img/photos/",

  contact: {
    address: "서울시 종로구 창신길 40-2 (2층)",
    addressEn: "2nd fl. 40-2 Changshin-gil, Jongno-gu, Seoul, Korea",
    directions: "동대문역(1호선) 1번 출구로 나와 U턴 후 첫 번째 오른쪽 골목길에서 2분 거리, 건물 2층",
    phone: "010-5633-2507",
    email: "khkim21c@gmail.com",
    mapUrl: "https://map.naver.com/v5/search/서울 종로구 창신길 40-2"
  },

  // 결제(통신판매)를 하려면 아래 정보가 푸터에 반드시 표시되어야 합니다. 확인 후 채워 주세요.
  business: {
    company: "사단법인 함께하는다문화네트워크 이태원지부 (확인 필요)",
    ceo: "김기학",
    bizNo: "000-00-00000 (입력 필요)",
    mailOrderNo: "제0000-서울종로-0000호 (입력 필요)",
    privacyOfficer: "김기학"
  },

  sns: {
    instagram: "https://www.instagram.com/baraka_little_library/",
    smartstore: "https://smartstore.naver.com/rabboggikit",
    blog: "",
    kakao: ""
  }
};
