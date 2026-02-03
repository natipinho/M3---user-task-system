export class SystemConfig {
    static setEnvironment(env) {
        SystemConfig.environment = env;
    }
    //getInfo(): é um método nativo do JavaScript
    static getInfo() {
        return {
            appName: SystemConfig.appName,
            version: SystemConfig.version,
            environment: SystemConfig.environment
        };
    }
}
SystemConfig.appName = 'User Task System';
SystemConfig.version = '2.0';
SystemConfig.environment = 'Production';
//# sourceMappingURL=SystemConfig.js.map