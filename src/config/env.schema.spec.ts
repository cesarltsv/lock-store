import { ValidateEnv } from './env.schema.js';

describe('validateEnv', () => {
  it('Should apply default values when variables are missing', () => {
    const env = ValidateEnv({});

    expect(env).toEqual({ NODE_ENV: 'development', PORT: 3000 });
  });
  it('Should convert PORT from string to a number', () => {
    const env = ValidateEnv({ PORT: 8080 });

    expect(env.PORT).toBe(8080);
  });
  it.each(['abc', '0', '700000'])('Should reject invalid port "%s"', (port) => {
    expect(() => ValidateEnv({ PORT: port })).toThrow(/PORT/);
  });

  it('Should reject an unknown NODE_ENV', () => {
    expect(() => ValidateEnv({ NODE_ENV: 'staging' })).toThrow(/NODE_ENV/);
  });
});
