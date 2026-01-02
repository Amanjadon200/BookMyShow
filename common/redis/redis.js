import redis from 'ioredis';
const redisClient = new redis({
    host: 'localhost',
    port: 6379
});
export { redisClient }