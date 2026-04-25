# 🎭 천안문화행사 PWA

천안的文化행사를 검색하고 등록할 수 있는 프로그레시브 웹 앱(PWA)입니다.

## 🚀 빠르게 시작하기

### Mac에서 프로젝트 열기

```bash
# 1. 프로젝트 클론 ( GitHub에 업로드 후 )
cd ~/Desktop
git clone https://github.com/YOUR_USERNAME/cheonan-culture.git
cd cheonan-culture

# 2. Claude Code로 열기
claude

# 3. 개발 서버 실행
npm run dev
```

프로젝트가 `http://localhost:3000` 에서 실행됩니다.

---

## 📁 프로젝트 구조

```
cheonan-culture/
├── src/
│   ├── app/                 # Next.js 페이지
│   │   ├── page.tsx        # 홈 ( 이벤트 목록 )
│   │   ├── events/         # 행사 페이지들
│   │   ├── auth/           # 로그인/회원가입
│   │   └── api/            # API 라우트
│   ├── components/         # UI 컴포넌트
│   │   ├── EventCard.tsx   # 행사 카드
│   │   ├── EventFilters.tsx # 검색/필터
│   │   ├── Header.tsx      # 네비게이션
│   │   └── ...
│   └── lib/
│       ├── supabase.ts     # Supabase 설정
│       └── types.ts        # 타입 정의
├── public/
│   ├── manifest.json       # PWA 설정
│   └── icons/             # 앱 아이콘
├── supabase/
│   └── schema.sql          # 데이터베이스 스키마
└── ...
```

---

## 🛠️ 기술 스택

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase ( PostgreSQL )
- **Auth**: Supabase Auth
- **PWA**: next-pwa
- **Icons**: Lucide React

---

## 📝 Supabase 설정 (반드시 해야 함!)

### 1. Supabase 프로젝트 생성

1. [supabase.com](https://supabase.com) 접속 → Sign up
2. **New Project** 클릭
3. 프로젝트 이름: `cheonan-culture`
4. Database Password: 복잡한 비밀번호 입력 (기억하세요!)
5. Region: `Northeast Asia (Seoul)` 선택
6. **Create new project** 클릭
7. 대기열에서 기다리기 (~2분)

### 2. 데이터베이스 스키마 적용

1. Supabase 대시보드 → **SQL Editor** 클릭 (왼쪽 메뉴)
2. `supabase/schema.sql` 파일의 내용 복사
3. SQL Editor에 붙여넣기
4. **Run** 버튼 클릭

### 3. API 키 복사

1. Supabase 대시보드 → **Settings** → **API**
2. 아래 값들을 복사:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public** key: `eyJhbG...` 로 시작하는 긴 키

### 4. 환경변수 설정

프로젝트 폴더에서:

```bash
# .env.local 파일 생성
touch .env.local
```

`.env.local` 파일을 메모장으로 열어서:

```
NEXT_PUBLIC_SUPABASE_URL=여기에_Project_URL_粘贴
NEXT_PUBLIC_SUPABASE_ANON_KEY=여기에_anon_key_粘贴
```

### 5. Supabase Auth 설정 (이메일 확인 안하려면)

1. Supabase → **Authentication** → **Settings**
2. **Enable email confirm** → **Disable**로 변경
3. **Save**

---

## 🔧 개발

### 필수 조건

- Node.js 18+ 설치
- npm 또는 yarn

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 열기

### 빌드 ( 배포 전 )

```bash
npm run build
```

### 배포 ( Vercel )

1. [vercel.com](https://vercel.com) 가입
2. **Add New Project** → GitHub repo 연결
3. Environment Variables에 아래 추가:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Deploy**

---

## 📱 PWA 앱으로 설치

### iPhone

1. Safari에서 프로젝트 열기
2. 공유 버튼 ( 아래 화살표 ) → **홈 화면에 추가**
3. 아이콘 확인 후 **추가**

### Android

1. Chrome에서 프로젝트 열기
2. 메뉴 ( ⋮ ) → **홈 화면에 추가**
3. 아이콘 확인 후 **추가**

---

## 🔐 사용자 역할

| 역할 | 설명 | 할 수 있는 것 |
|------|------|--------------|
| `user` | 일반 회원 | 이벤트 검색, 조회 |
| `organizer` | 운영자 | 이벤트 등록, 수정, 삭제 |
| `admin` | 관리자 | 모든 기능 |

### 운영자 권한 받기

현재는 SQL로 직접 변경해야 합니다:

1. Supabase → **SQL Editor**
2. 아래 SQL 실행 (이메일换成实际邮箱):

```sql
UPDATE profiles SET role = 'organizer' WHERE email = 'your@email.com';
```

---

## 🎨 커스터마이징

### 색상 변경

`tailwind.config.ts` 수정:

```typescript
colors: {
  primary: {
    DEFAULT: '#5C6BC0',  // 이 색상 변경
    // ...
  }
}
```

### 로고 변경

1. `public/icons/` 폴더의 SVG 파일들 교체
2. 아이콘 크기: 192x192, 512x512

---

## 🐛 문제 해결

### "SupabaseUrl is required" 에러

→ `.env.local` 파일 확인, Supabase URL과 키가正确히 输入되었는지 확인

### 빌드 실패

```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

### 데이터베이스 연결 실패

→ Supabase 프로젝트가 활성 상태인지 확인
→ IP 제한이 있는지 확인 ( Supabase → Settings → Database )

---

## 📚 배운 내용

이 프로젝트를 통해 배우는 것들:

1. **Next.js 14** - 최신 React 프레임워크
2. **Supabase** - 서버 없는 백엔드 ( DB + Auth + Storage )
3. **PWA** - 앱처럼 설치 가능한 웹사이트
4. **Tailwind CSS** - 유틸리티 우선 CSS
5. **TypeScript** - 안전한 코드 작성

---

## 💡 다음 단계

1. 더 많은 기능 추가 ( 캘린더, 즐겨찾기, 공유 )
2. 지도 연동 ( 카카오맵 또는 네이버맵 )
3. 푸시 알림
4. iOS/Android 네이티브 앱 변환

---

**Created with ❤️ for Cheonan**