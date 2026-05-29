export type PricingBreakdown = {
  acquisitionCost: number;
  marginRate: number;
  listPrice: number;
  expectedProfit: number;
};

export interface PricingStrategy {
  readonly marginRate: number;
  calculate(acquisitionCost: number): PricingBreakdown;
}

export class FixedMarginPricingStrategy implements PricingStrategy {
  constructor(public readonly marginRate: number) {}

  calculate(acquisitionCost: number): PricingBreakdown {
    const expectedProfit = roundMoney(acquisitionCost * this.marginRate);
    const listPrice = roundMoney(acquisitionCost + expectedProfit);

    return {
      acquisitionCost,
      marginRate: this.marginRate,
      listPrice,
      expectedProfit
    };
  }
}

export const vehiclePricingStrategy = new FixedMarginPricingStrategy(0.35);

export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
