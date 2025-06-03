"use client";

import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme} from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
// Re-export the useTheme hook from next-themes
export const useTheme = useNextTheme