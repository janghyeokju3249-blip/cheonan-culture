# GitHub에 프로젝트 업로드하기 (천안문화행사)

## 방법 1: GitHub CLI (더 간단함)

### 1. GitHub CLI 설치 (서버에 없다면)

```bash
# Linux/Ubuntu
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update
sudo apt install gh
```

### 2. GitHub 로그인

```bash
gh auth login
```

- **GitHub.com** 선택
- **HTTPS** 선택
- **Login with a browser** 선택
- 터미널의 instructions 따라하기

### 3. 프로젝트 폴더에서

```bash
cd /home/openclaw/workspace/cheonan-culture

# Git 초기화
git init
git add .
git commit -m "Initial commit: 천안문화행사 PWA"

# GitHub에 repo 만들기 + 푸시
gh repo create cheonan-culture --public --source=. --push

# 원격 저장소 확인
git remote -v
```

끝! 🎉

---

## 방법 2: HTTPS (traditional)

### 1. GitHub에서 Personal Access Token 만들기

1. GitHub → Settings → Developer settings → Personal access tokens → **Generate new token**
2. Note: `cheonan-culture`
3. Scopes: `repo` (全部にチェック)
4. **Generate token** → 토큰 복사 (꼭 기억!)

### 2. 프로젝트에서

```bash
cd /home/openclaw/workspace/cheonan-culture

# Git 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: 천안문화행사 PWA"

# 원격 저장소 추가
git remote add origin https://github.com/YOUR_USERNAME/cheonan-culture.git

# 커밋推送 (username에 GitHub用户名, password에刚才のtoken 입력)
git push -u origin master
```

**주의**: password에 이메일이 아니라 **Token**을 입력해야 합니다!

---

## Mac에서 클론하기

GitHub에 업로드한 후, Mac에서：

```bash
# Desktop으로 이동
cd ~/Desktop

# 클론
git clone https://github.com/YOUR_USERNAME/cheonan-culture.git

# 폴더로 이동
cd cheonan-culture

# 의존성 설치
npm install

# Claude Code로 열기
claude

# 또는 개발 서버 바로 실행
npm run dev
```

---

## 파일 업데이트하기 (以后的)

Mac에서 작업한 후:

```bash
git add .
git commit -m "수정 내용 설명"
git push
```

서버에서 다시 받기:

```bash
cd ~/Desktop/cheonan-culture
git pull
```

---

## ⚠️ 주의

`.env.local` 파일은 Git에 올라가지 않도록 (.gitignore에 이미 등록됨) 되어있습니다.

Mac에서 다시 설정해야 합니다:

```bash
touch .env.local
# Supabase 설정 입력
```

---

## 🎉 완료!

이제 Mac에서 Claude Code를 열고:

```bash
cd ~/Desktop/cheonan-culture
claude
```

"Create a README in Korean with setup instructions"라고 입력하면 이 파일이 보입니다!

---

**Questions?** GitHub documentation: https://docs.github.com/