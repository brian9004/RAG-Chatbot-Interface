import type { ReactNode } from "react";

interface SearchProps {
  children: ReactNode;
}

export default function Search({ children }: SearchProps) {
  return <div className="search">{children}</div>;
}
