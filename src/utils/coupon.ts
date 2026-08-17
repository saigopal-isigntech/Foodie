export type CouponDefinition =
  | {
      type: "fixed";
      value: number;
    }
  | {
      type: "percentage";
      value: number;
    };

export const coupons: Record<string, CouponDefinition> = {
  FIRST100: {
    type: "fixed",
    value: 100,
  },

  FOODIE50: {
    type: "fixed",
    value: 50,
  },

  SAVE75: {
    type: "fixed",
    value: 75,
  },

  WELCOME20: {
    type: "percentage",
    value: 20,
  },
};

export const applyCoupon = (
  code: string,
  subtotal: number,
) => {
  const normalizedCode = code.trim().toUpperCase();

  const coupon = coupons[normalizedCode];

  if (!coupon) {
    return {
      valid: false,
      code: normalizedCode,
      discount: 0,
    };
  }

  const discount =
    coupon.type === "fixed"
      ? coupon.value
      : subtotal * (coupon.value / 100);

  return {
    valid: true,
    code: normalizedCode,
    discount: Number(discount.toFixed(2)),
  };
};