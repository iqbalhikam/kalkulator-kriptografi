export interface EuclideanStep {
  a: number;
  b: number;
  q: number;
  r: number;
  t1: number;
  t2: number;
  t: number;
}

export interface ModPowStep {
  step: number;
  exp: number;
  isOdd: boolean;
  prevResult: number;
  currentBase: number;
  newResult: number;
  newBase: number;
}

export function isPrime(num: number): boolean {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  let i = 5;
  while (i * i <= num) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
    i += 6;
  }
  return true;
}

export function generateRandomPrime(max: number = 100): number {
  const primes = [];
  for (let i = 2; i <= max; i++) {
    if (isPrime(i)) primes.push(i);
  }
  return primes[Math.floor(Math.random() * primes.length)];
}

export function gcd(a: number, b: number): number {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

export function gcdSteps(a: number, b: number): { a: number, b: number, q: number, r: number }[] {
  let steps = [];
  while (b !== 0) {
    let q = Math.floor(a / b);
    let r = a % b;
    steps.push({ a, b, q, r });
    a = b;
    b = r;
  }
  return steps;
}

export function getValidExponents(phi: number): number[] {
  const exponents = [];
  // Typically e starts from 3. We check up to phi - 1, or max a reasonable number like 100 to avoid freezing
  const maxCheck = Math.min(phi - 1, 100);
  for (let e = 3; e <= maxCheck; e++) {
    if (gcd(e, phi) === 1) {
      exponents.push(e);
    }
  }
  return exponents;
}

export function extendedEuclideanSteps(e: number, phi: number): { steps: EuclideanStep[], d: number } {
  let steps: EuclideanStep[] = [];
  let a = phi;
  let b = e;
  let t1 = 0;
  let t2 = 1;

  while (b > 0) {
    let q = Math.floor(a / b);
    let r = a - q * b;
    let t = t1 - q * t2;

    steps.push({ a, b, q, r, t1, t2, t });

    a = b;
    b = r;
    t1 = t2;
    t2 = t;
  }

  // If gcd is not 1, modular inverse doesn't exist
  if (a !== 1) {
    return { steps, d: -1 };
  }

  let d = t1;
  if (d < 0) {
    d = d + phi;
  }

  return { steps, d };
}

// Repeated squaring approach for M^e mod n
export function modPowSteps(base: number, exp: number, mod: number): { steps: ModPowStep[], result: number } {
  let steps: ModPowStep[] = [];
  let result = 1;
  let currentBase = base % mod;
  
  let currentExp = exp;
  let stepCount = 1;
  
  while (currentExp > 0) {
    let isOdd = currentExp % 2 === 1;
    let prevResult = result;
    
    if (isOdd) {
      result = (result * currentBase) % mod;
    }
    
    let newBase = (currentBase * currentBase) % mod;
    
    steps.push({
      step: stepCount++,
      exp: currentExp,
      isOdd: isOdd,
      prevResult: prevResult,
      currentBase: currentBase,
      newResult: result,
      newBase: newBase
    });
    
    currentExp = Math.floor(currentExp / 2);
    currentBase = newBase;
  }
  
  return { steps, result };
}
