export interface ProductComparisonProps {
  // Define your props types here
  className?: string;
  children?: React.ReactNode;
}

export interface ProductComparisonState {
  // Define your state types here
  isLoading: boolean;
  error: string | null;
}
