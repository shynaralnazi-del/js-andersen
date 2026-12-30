function evaluateAccess(user) {
  const name = (user.name ?? "Guest").trim() || "Guest";
  const age = Number(user.age);
  const basePrice = Number(user.basePrice ?? 100);
  const hasPromo = Boolean(user.hasPromo);

  if (Number.isNaN(age) || age < 0) {
    return { name, allowed: false, reason: "Invalid age" };
  }

  if (age < 18 && !user.parentalConsent) {
    return { name, allowed: false, reason: "Underage without consent" };
  }

  let finalPrice = basePrice;
  if (hasPromo) {
    finalPrice = basePrice * 0.8;
  } else if (age >= 60) {
    finalPrice = basePrice * 0.85;
  }

  return {
    name,
    allowed: true,
    finalPrice,
    tier: hasPromo ? "promo" : "standard",
  };
}

console.log(evaluateAccess({ name: "", age: 25, basePrice: 0, hasPromo: true }));
console.log(evaluateAccess({ name: "Shynar", age: 17, parentalConsent: false }));
console.log(evaluateAccess({ name: "Ali", age: 65, basePrice: 200 }));
