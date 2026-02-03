export class IdGenerator {
    static generate() {
        IdGenerator.counter++;
        return IdGenerator.counter;
    }
}
IdGenerator.counter = 0;
//# sourceMappingURL=IdGenerator.js.map