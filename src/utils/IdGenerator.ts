export class IdGenerator {
    private static counter: number = 0;

    static generate(): number {
        IdGenerator.counter++;
        return IdGenerator.counter;
    }
}