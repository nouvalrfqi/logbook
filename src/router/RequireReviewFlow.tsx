import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { hasReviewFlow } from './reviewFlow';

export const RequireReviewFlow: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { branchId, employeeId } = useParams();
  if (
    !branchId ||
    !employeeId ||
    !hasReviewFlow(Number(branchId), Number(employeeId))
  ) {
    return <Navigate to="/manajemen" replace />;
  }
  return <>{children}</>;
};
