import pino from 'pino';
import { appEnv } from '@config/env.js';

const loggerOptions: pino.LoggerOptions = {
  level: appEnv.logLevel
};

if (appEnv.nodeEnv === 'development') {
  loggerOptions.transport = {
    target: 'pino-pretty',
    options: { colorize: true }
  };
}

export const logger = pino(loggerOptions);
