import { useCallback, useState } from "react";

export function useToggle(
  initialValue: boolean = false
): [boolean, () => void, (value: boolean) => void] {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => setValue((prev) => !prev), []);
  const set = useCallback((val: boolean) => setValue(val), []);

  return [value, toggle, set];
}
