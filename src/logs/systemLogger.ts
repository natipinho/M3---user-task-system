import { formatDateTime } from '../utils/dateUtils.js';

export class SystemLogger {
    private static logs: string[] = [];

    static log(message: string): void {
        SystemLogger.logs.push(`[${formatDateTime(new Date())}] ${message}`);
    }

    static getLogs(): string[] {
        return SystemLogger.logs;
    }

    static clear(): void {
        SystemLogger.logs = [];
    }
}