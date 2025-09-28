export default () => ({

  GATEWAY_PORT: process.env.GATEWAY_PORT,
  AUTH_HOST: process.env.AUTH_HOST,
  AUTH_PORT: process.env.AUTH_PORT,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES: process.env.JWT_EXPIRES,
  MONGO_URL: process.env.MONGO_URL,
});
