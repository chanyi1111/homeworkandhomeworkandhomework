import { Singleton } from "./singleton";


const a = Singleton.getInstance();
const b = Singleton.getInstance();


console.log("=== 동일한 인스턴스인지 확인 ===");
console.log(`a === b: ${a === b}`);




console.log();
console.log("=== 상태가 공유되는지 확인 ===");
console.log(`변경 전  a.counter = ${a.counter}, b.counter = ${b.counter}`);
a.counter += 1;
a.counter += 1;
a.setting = "변경된 설정";
console.log("a에서 counter를 2번 증가시키고, setting을 바꿈");
console.log(`변경 후  b.counter = ${b.counter}`);
console.log(`변경 후  b.setting = ${b.setting}`);
