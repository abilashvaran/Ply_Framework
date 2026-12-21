import fs from 'fs';

export function logger(message) {

    fs.mkdirSync('report/logs', { recursive: true });

    const time = new Date().toLocaleString();

    const msg = `${time} - ${message}`;

    console.log(msg);

    fs.appendFileSync('report/logs/execution.log', msg + '\n');
} 