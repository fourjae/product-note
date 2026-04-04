# Commit Message Rules

## Goal
모든 커밋 메시지는 짧고 일관되며, 변경 목적이 바로 보이도록 작성한다.

## Format
type(scope): summary

## Rules
- `type(scope): summary` 형식을 사용한다.
- `type`은 영어 소문자로 작성한다.
- `scope`는 가능하면 작성하되, 없으면 생략 가능하다.
- `summary`는 한국어로 작성한다.
- 한 줄로 작성한다.
- 마침표는 붙이지 않는다.
- 의미 없는 표현은 쓰지 않는다.
  - 예: 수정, 변경, 작업
- 무엇을 왜 바꿨는지 드러나게 작성한다.
- 가능하면 50자 이내로 작성한다.
- 여러 변경이 섞여 있으면 가장 핵심 변경 기준으로 작성한다.

## Types
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `refactor`: 리팩터링
- `docs`: 문서 작성 및 수정
- `test`: 테스트 추가 및 수정
- `chore`: 기타 유지보수 작업
- `style`: 포맷팅, 린트, 공백 등 비기능 변경
- `perf`: 성능 개선
- `ci`: CI/CD 설정 변경
- `build`: 빌드 설정 및 의존성 변경
- `rename`: 파일/클래스/메서드 이름 변경
- `remove`: 코드/파일/설정 제거

## Scope Examples
- auth
- user
- order
- product
- payment
- common
- api
- batch
- grid
- admin
- ci
- docs
- claude

## Good Examples
- feat(auth): 로그인 실패 횟수 제한 추가
- fix(grid): 셀 포커스 이동 조건 오류 수정
- refactor(user): 사용자 상태 검증 로직 분리
- docs(claude): 커밋 메시지 규칙 추가
- test(order): 주문 취소 케이스 테스트 추가
- chore(deps): 스프링 의존성 버전 업데이트
- perf(product): 상품 목록 조회 쿼리 성능 개선
- ci(deploy): 태그 배포 파이프라인 조건 수정
- build(gradle): QueryDSL 설정 추가
- rename(common): 에러 코드 enum 이름 정리
- remove(legacy): 미사용 레거시 유틸 제거

## Bad Examples
- fix: 수정
- feat: 기능 추가
- refactor: 코드 정리
- chore: 이것저것 수정
- update: 여러 부분 변경

## Additional Instructions
- 사용자가 변경 내용을 설명하면, 그 내용을 바탕으로 가장 적절한 `type`과 `scope`를 스스로 선택한다.
- 여러 후보가 가능하면 가장 보수적이고 명확한 표현을 선택한다.
- 요약은 추상적으로 쓰지 말고 변경 대상을 포함한다.
- 가능하면 도메인 또는 모듈 이름을 `scope`에 반영한다.

## Output Style
커밋 메시지만 코드블록 없이 한 줄로 출력한다.

## Examples for Transformation
입력: 로그인 토큰 재발급 API 추가
출력: feat(auth): 로그인 토큰 재발급 API 추가

입력: TUI Grid에서 행 선택 후 포커스가 잘못 이동하는 문제 수정
출력: fix(grid): 행 선택 후 포커스 이동 오류 수정

입력: 공통 예외 처리 클래스를 분리하고 중복 로직 제거
출력: refactor(common): 공통 예외 처리 구조 분리

입력: Claude 작업 규칙 문서 추가
출력: docs(claude): 작업 규칙 문서 추가
