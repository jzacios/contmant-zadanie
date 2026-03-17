export interface User {
  id: string;
  name: string;
  avatar: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  features: FeatureId[];
  userIds: string[];
}

export type FeatureId = string;

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export interface FeatureComponentProps {
  userId: string;
}
