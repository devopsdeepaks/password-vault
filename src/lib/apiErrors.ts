import { NextResponse } from 'next/server';

/**
 * Global Error Response Utilities
 * Standardized error responses across all API routes
 */

export const ErrorResponses = {
  // Authentication Errors (401)
  unauthorized: (message = 'Authentication required') =>
    NextResponse.json(
      { error: 'Unauthorized', message },
      { status: 401 }
    ),

  // Authorization Errors (403)
  forbidden: (message = 'Access denied') =>
    NextResponse.json(
      { error: 'Forbidden', message },
      { status: 403 }
    ),

  // Not Found Errors (404)
  notFound: (resource = 'Resource') =>
    NextResponse.json(
      { error: 'Not Found', message: `${resource} not found` },
      { status: 404 }
    ),

  // Validation Errors (400)
  badRequest: (message: string, details?: Record<string, string>) =>
    NextResponse.json(
      { error: 'Bad Request', message, details },
      { status: 400 }
    ),

  // Server Errors (500)
  serverError: (error?: Error | unknown, context?: string) => {
    const message = error instanceof Error ? error.message : 'Internal server error';
    console.error(`Server Error${context ? ` [${context}]` : ''}:`, error);
    
    return NextResponse.json(
      { 
        error: 'Internal Server Error',
        message: context || 'An unexpected error occurred',
        ...(process.env.NODE_ENV === 'development' && { details: message })
      },
      { status: 500 }
    );
  },

  // Rate Limit Errors (429)
  tooManyRequests: (retryAfter?: number) =>
    NextResponse.json(
      { 
        error: 'Too Many Requests', 
        message: 'Rate limit exceeded. Please try again later.',
        retryAfter 
      },
      { 
        status: 429,
        headers: retryAfter ? { 'Retry-After': retryAfter.toString() } : {}
      }
    ),

  // Database Errors
  databaseError: (error?: Error | unknown) => {
    console.error('Database Error:', error);
    return NextResponse.json(
      { 
        error: 'Database Error',
        message: 'Failed to process database operation'
      },
      { status: 500 }
    );
  },
};

/**
 * Success Response Utilities
 */
export const SuccessResponses = {
  ok: <T>(data: T) =>
    NextResponse.json(data, { status: 200 }),

  created: <T>(data: T) =>
    NextResponse.json(data, { status: 201 }),

  noContent: () =>
    new NextResponse(null, { status: 204 }),
};

/**
 * Async Error Handler Wrapper
 * Wraps async route handlers to catch errors automatically
 */
export function withErrorHandler<T extends (...args: unknown[]) => Promise<NextResponse>>(
  handler: T,
  context?: string
): T {
  return (async (...args: Parameters<T>) => {
    try {
      return await handler(...args);
    } catch (error) {
      return ErrorResponses.serverError(error, context);
    }
  }) as T;
}
