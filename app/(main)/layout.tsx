import Providers from "@/app/(main)/providers";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Providers>
      <body className="bp-grid flex min-h-full flex-col text-ink antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}

          <Toaster />
        </ThemeProvider>
      </body>
    </Providers>
  );
}
