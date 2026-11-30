# Singleton 패턴 실습 (초급프로젝트 11주차)

## 선택한 언어와 실행 환경
- 언어: TypeScript
- 버전: Node.js v22, TypeScript 컴파일러 tsc 7.0, 실행 도구 tsx 4.x

## 파일 구성
- `singleton.ts` : Singleton 클래스 구현
- `main.ts` : 동일한 인스턴스인지, 상태가 공유되는지 확인하는 실행 코드

## 실행 방법
```bash
npx tsx main.ts
```

## 실행 결과
```
=== 동일한 인스턴스인지 확인 ===
a === b: true

=== 상태가 공유되는지 확인 ===
변경 전  a.counter = 0, b.counter = 0
a에서 counter를 2번 증가시키고, setting을 바꿈
변경 후  b.counter = 2
변경 후  b.setting = 변경된 설정
```

생성자를 `private`으로 막았기 때문에 `new Singleton()`을 직접 쓰면 컴파일 오류가 납니다.
```
error TS2673: Constructor of class 'Singleton' is private and only accessible within the class declaration.
```

## 설명
- 인스턴스는 Singleton 클래스의 private static instace에 보관합니다.
- getInstance() 는 instacnce가 비어 있을 때 즉 처음 요청 할때만 객체를 새로 만들고, 이미 있으면 그 객체를 돌려주기 때문에 다시 요청해도 새로운 객체가 만들어지지 않는다.
- 생성자를 private로 선언해서 클래스 바깥에서 new로 인스턴스를 맘대로 만들 수 없게 했습니다.
- a === b 가 true라는 것은 두 변수가 하나의 객체를 가리킨다는 것이며, 그래서 a에서 바꾼 counter 값과 setting 값이 b에서도 그대로 보인다.
