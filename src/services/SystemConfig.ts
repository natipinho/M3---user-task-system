export class SystemConfig {
    private static appName: string = 'User Task System';
    private static version: string = '2.0';
    private static environment: string = 'Production'

    static setEnvironment(env: string): void {
        SystemConfig.environment = env;
    }

//getInfo(): é um método nativo do JavaScript
    static getInfo(): {appName: string, version: string, environment: string} {
        return {
        appName: SystemConfig.appName,
        version: SystemConfig.version,
        environment: SystemConfig.environment
    }
    }
}

