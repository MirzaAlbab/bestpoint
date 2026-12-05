const { MongoStore } = require('connect-mongo');
function createSessionOptions(env = process.env, storeFactory = options => MongoStore.create(options)) {
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 32) {
    throw new Error('SESSION_SECRET must contain at least 32 characters');
  }
  return {
    secret: env.SESSION_SECRET,
    store: storeFactory({ mongoUrl: env.MONGODB_URI || 'mongodb://127.0.0.1/bestpoints' }),
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: env.NODE_ENV === 'production', maxAge: 60 * 60 * 1000 },
  };
}
module.exports = { createSessionOptions };
