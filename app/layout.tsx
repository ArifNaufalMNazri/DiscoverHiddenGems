import type { ChildrenProps } from "./types";
export default function RootLayout({ children }: ChildrenProps) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
