# 유신 업무 도구

CM 대가와 건설사업관리기술인 제안 연봉을 검토하는 React 웹앱입니다.

- 배포 주소: https://kyoungbinkim.github.io/jangseonweb

## 주요 화면

- 홈: 유신 워드마크
- CM 대가 산출: 노무비, 직접경비, 공급가액, 부가가치세와 총액 계산
- 연봉 산정: 경력증명서 PDF 정보 추출, 역량 점수 계산, 직급·보정 요인 기반 제안 연봉 검토

CM 산출 이력은 브라우저 로컬 저장소에 보관하며 텍스트 보고서로 내려받을 수 있습니다. 연봉 검토 보고서는 브라우저의 인쇄 기능을 통해 PDF로 저장할 수 있습니다.

## 실행

```bash
npm install
npm start
```

개발 서버는 `http://localhost:3000/jangseonweb`에서 열립니다.

## 검증

```bash
npm test -- --watchAll=false --runInBand
npm run build
```

## 배포

```bash
npm run deploy
```

`prestart`와 `prebuild` 단계에서 PDF.js 워커를 `public/`으로 복사하므로, 생성된 `public/pdf.worker.mjs`는 Git에 포함하지 않습니다.
