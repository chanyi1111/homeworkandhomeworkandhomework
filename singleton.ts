export class Singleton {

  private static instance: Singleton | null = null;

  public counter: number = 0; 
  public setting: string = "기본 설정"; 


  private constructor() {}

  public static getInstance(): Singleton {
    if (Singleton.instance === null) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}
