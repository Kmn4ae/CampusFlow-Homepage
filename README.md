# CampusFlow-Homepage

- Next.js 코드 사용
- Firebase Hosting으로 배포 (정적 파일 `out/`)
- 도메인: KM4BROTHERS.com

## 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## 배포

```bash
npx firebase-tools@16.0.1 login                         # 처음 한 번
npx firebase-tools@16.0.1 deploy --only hosting         # lint와 빌드 뒤 배포
```
