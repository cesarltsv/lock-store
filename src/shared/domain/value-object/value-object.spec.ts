import { ValueObject } from './value-object.js';

type AmountProps = {
  amount: number;
  currency: string;
};

class Amount extends ValueObject<AmountProps> {
  static of(amount: number, currency: string): Amount {
    return new Amount({ amount, currency });
  }

  forceAmount(amount: number): void {
    (this.props as AmountProps).amount = amount;
  }
}

class OtherAmount extends ValueObject<AmountProps> {
  static of(amount: number, currency: string): OtherAmount {
    return new OtherAmount({ amount, currency });
  }
}

describe('ValueObject', () => {
  it('Should be equal to another instance with the same value', () => {
    const first = Amount.of(10, 'BRL');
    const second = Amount.of(10, 'BRL');

    expect(first.equals(second)).toBe(true);
  });

  it('Should not be equal when any value is different', () => {
    const first = Amount.of(10, 'BRL');

    expect(first.equals(Amount.of(12, 'BRL'))).toBe(false);
    expect(first.equals(Amount.of(10, 'USD'))).toBe(false);
  });

  it('Should not be equal with different object value', () => {
    const amount = Amount.of(10, 'BRL');
    const otherAmount = OtherAmount.of(10, 'BRL');

    expect(amount.equals(otherAmount)).toBe(false);
  });

  it('Should return false when compared with undefined', () => {
    const amount = Amount.of(10, 'BRL');

    expect(amount.equals(undefined)).toBe(false);
  });

  it('Should be immutable', () => {
    const amount = Amount.of(10, 'BRL');

    expect(() => amount.forceAmount(99)).toThrow(TypeError);
    expect(amount.equals(Amount.of(10, 'BRL'))).toBe(true);
  });
});
