// 기본 주소 baro-prepaid.pages.dev 로 들어온 요청만 1mintelecom.com 같은 경로로 301.
// 같은 내용이 두 주소에 있으면 검색엔진이 중복 문서로 보기 때문 (모두영어 workers.dev 정리와 같은 이유, 2027-01-02).
// PR 미리보기 주소(<해시>.baro-prepaid.pages.dev, <브랜치>.baro-prepaid.pages.dev)와 1mintelecom.com 은 그대로 둔다.
const FROM_HOST = 'baro-prepaid.pages.dev';
const TO_ORIGIN = 'https://1mintelecom.com';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === FROM_HOST) {
    return Response.redirect(TO_ORIGIN + url.pathname + url.search, 301);
  }
  return context.next();
}
