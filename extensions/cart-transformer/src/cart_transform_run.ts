import type {
  CartTransformRunInput,
  CartTransformRunResult,
} from "../generated/api";

const NO_CHANGES: CartTransformRunResult = {
  operations: [],
};

export function cartTransformRun(
  input: CartTransformRunInput,
): CartTransformRunResult {
  const isVipCustomer =
    input.cart.buyerIdentity?.customer?.hasAnyTag === true;

  if (!isVipCustomer) {
    return NO_CHANGES;
  }

  const operations = input.cart.lines.map((cartLine) => {
    const originalPrice = Number(
      cartLine.cost.amountPerQuantity.amount,
    );

    const vipPrice = originalPrice * 0.5;

    return {
      lineUpdate: {
        cartLineId: cartLine.id,
        price: {
          adjustment: {
            fixedPricePerUnit: {
              amount: vipPrice.toFixed(2),
            },
          },
        },
      },
    };
  });

  return {
    operations,
  };
}