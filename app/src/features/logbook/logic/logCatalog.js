export function getLogById(logs, logId) {
    return logs.find((log) => log.id === logId);
}
