import os from 'os';

const getPrivateIP = (): string | null => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name] || []) {
      if (
        net.family === 'IPv4' &&
        !net.internal &&
        net.address.startsWith('192.168.')
      ) {
        return net.address;
      }
    }
  }

  return null;
};

export const serverPort = Number(process.env.SERVER_PORT ?? process.env.PORT ?? 5000);

export const runtimeEnv = typeof Bun !== 'undefined' && Bun?.env ? Bun.env : process.env;
  
export const logInfo = {
  success: {
    message: 'Connected to PostgreSQL database successfully',
    private_ip: getPrivateIP() ?? 'No private IP found',
    env: runtimeEnv.NODE_ENV,
    host: runtimeEnv.PG_DB_HOST,
    port: runtimeEnv.PG_DB_PORT,
    user: runtimeEnv.PG_DB_USER,
    database: runtimeEnv.PG_DB_NAME,
    server_port: serverPort,
    bucket: runtimeEnv.S3_BUCKET || 'No S3 bucket configured',
  },
  error: {
    message: 'Failed to connect to PostgreSQL database',
    private_ip: getPrivateIP() ?? 'No private IP found',
    host: runtimeEnv.PG_DB_HOST,
    port: runtimeEnv.PG_DB_PORT,
    user: runtimeEnv.PG_DB_USER,
    database: runtimeEnv.PG_DB_NAME,
    bucket: runtimeEnv.S3_BUCKET,
  },
}