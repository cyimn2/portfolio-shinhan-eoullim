# 신한은행 사내 인트라넷 어울림 구축 프로젝트 — Portfolio

Figma 디자인(port_최영일 / node 2251:47780)을 HTML/CSS/JS로 퍼블리싱한 포트폴리오 페이지입니다.

- **1920 고정 스테이지**: 1920 모니터에서 1:1, 더 넓은 화면은 가운데 정렬(확대 없음, 히어로 배경은 좌우 연장), 1920 미만은 비율 그대로 축소
- **화면 목업 8종**: Figma 2x export를 베젤 기준으로 크롭해 905px(1x)·1810px(2x)로 리샘플링, 그림자는 Figma effect 값을 CSS `box-shadow`로 그대로 적용
- **모션**: 우아한형제들 퍼블리싱과 동일 — 히어로 이미지 scale-in, 요소별 scroll reveal(아래 60px → 제자리 페이드), 나란한 화면은 순서대로
- 호버 효과 없음, `prefers-reduced-motion` 대응

## 실행

정적 파일이므로 `index.html`을 열거나 로컬 서버로 확인합니다.

```
python -m http.server 8000
```
