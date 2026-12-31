import pino from 'pino';
export const logger=pino({level:process.env.LOG_LEVEL??'info',base:null,redact:['password','accessToken','authorization','req.headers.authorization','req.headers.cookie']});
export function requestLogger(correlationId:string){return logger.child({correlationId});}
