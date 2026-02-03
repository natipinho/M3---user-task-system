import { formatDateTime } from '../utils/dateUtils.js';
export class SystemLogger {
    static log(message) {
        SystemLogger.logs.push(`[${formatDateTime(new Date())}] ${message}`);
    }
    static getLogs() {
        return SystemLogger.logs;
    }
    static clear() {
        SystemLogger.logs = [];
    }
}
SystemLogger.logs = [];
//# sourceMappingURL=systemLogger.js.map