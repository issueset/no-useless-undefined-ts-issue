export function fn1(): undefined {
	return undefined;
}

export function fn2(): void {
	return undefined;
}

export function fn3() {
	return undefined;
}

export function fn4(): number | undefined {
  if (1+1 > Math.random()) {
    return 2;
  } else {
    return undefined;
  }
}

export function fn5(): number | void {
  if (1+1 > Math.random()) {
    return 2;
  } else {
    return undefined;
  }
}

export function fn6() {
  if (1+1 > Math.random()) {
    return 2;
  } else {
    return undefined;
  }
}
