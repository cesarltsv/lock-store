import { DomainError } from './domain-error.js';

class SampleError extends DomainError {
  readonly code = 'SAMPLE_ERROR';
}

describe('DomainError', () => {
  it('should keep the message', () => {
    const error = new SampleError('Internal Server Error.');

    expect(error.message).toBe('Internal Server Error.');
  });

  it('should expose the stable code defined by th subclass', () => {
    const error = new SampleError('Internal Server Error.');

    expect(error.code).toBe('SAMPLE_ERROR');
  });

  it('should use the subclass name as the error name', () => {
    const error = new SampleError('Internal Server Error.');

    expect(error.name).toBe('SampleError');
  });

  it('should be a Error and a DomainError', () => {
    const error = new SampleError('Internal Server Error.');

    expect(error).instanceOf(Error);
    expect(error).instanceOf(DomainError);
  });
});
