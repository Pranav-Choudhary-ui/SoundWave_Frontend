export function getErrorMessage(error) {
  if (isApiError(error)) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred";
}

export function isApiError(error) {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    "status" in error
  );
}

export function isUnauthorized(error) {
  return isApiError(error) && error.status === 401;
}

export function isForbidden(error) {
  return isApiError(error) && error.status === 403;
}
