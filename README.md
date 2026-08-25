# 그 자리의 빛

현장광만으로 찍은 듯한 사진 열 장을 화면 전체 배경으로 깔고, 스크롤에 따라 배경이 교차되는 사진 에세이 사이트.

## 실행

정적 파일이라 서버 하나만 띄우면 된다. `file://` 로 열면 웹폰트와 이미지 경로가 막힌다.

```bash
python3 -m http.server 8787
# http://localhost:8787
```

## 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 골격. 표제와 판권만 하드코딩, 장면 10개는 JS가 생성 |
| `styles.css` | 배경 스택, 스크림·비네트·그레인, 장면 배치 6종, 반응형 |
| `main.js` | 장면 데이터(`DATA`), 배경 교차, 인덱스, 선행 로딩, 키보드 이동 |
| `images/*.webp` | 배포용 배경 10장 (합쳐서 712KB) |
| `originals/*.png` | 생성 원본 10장 (1536×1024, 합쳐서 20MB) |

## 조작

- 스크롤 또는 위·아래 방향키로 장면 이동
- 오른쪽 인덱스를 누르면 해당 장면으로 이동
- 왼쪽 레일에 현재 위치, 상단 오른쪽에 그 사진이 찍힌 시각 표시

## 장면 고치기

`main.js` 위쪽의 `DATA` 배열만 손대면 된다. 항목마다 이렇게 읽는다.

- `file` — `images/` 안의 파일명
- `focus` — `background-position` 값. 좁은 화면에서 인물이 잘려 나가지 않게 잡는다
- `time` `place` `light` — 메타 줄에 그대로 찍힌다
- `title` — 큰 제목. `<br>` 로 줄을 끊는다
- `text` `tags` — 본문과 꼬리표
- `pos` — 글자 자리. `tl` `ml` `bl` `tr` `mr` `br` 중 하나. 사진에서 비어 있는 쪽을 고른다
- `side` — 어두워질 쪽. `pos` 가 `*l` 이면 `left`, `*r` 이면 `right`

사진을 갈아 끼울 때는 `pos` 와 `side` 를 그 사진의 여백 방향에 맞춰 다시 잡아야 글자가 인물 위에 얹히지 않는다.

## 이미지 다시 만들기

`photoreal` 스킬로 프롬프트를 조립하고 `codex-image` 로 5장씩 병렬 생성했다.

```bash
python3 ~/.claude/skills/photoreal/scripts/build_prompt.py \
  --subject "실사 사진. 20~30대 한국인 한 명" \
  --scene custom --situation "..." --n 5 --level standard --charm plain

~/.claude/skills/codex-image/scripts/codex_imagegen_batch.sh ./originals \
  "<프롬프트>::01-dawn-diner.png"
```

배포용 변환은 이렇게 했다.

```bash
cwebp -q 80 -m 6 -sharp_yuv -metadata none \
  originals/01-dawn-diner.png -o images/01-dawn-diner.webp
```

## 밝혀 둘 것

수록된 사진은 모두 생성 모델로 만든 이미지다. 화면에 보이는 사람은 실제 인물이 아니고, 어떤 장면도 실제로 촬영된 일이 없다. 사이트 맨 아래 판권에도 같은 내용을 적어 두었다.
