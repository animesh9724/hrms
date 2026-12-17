/**
 * Shared Lib: API Interceptors
 * 
 * Request and response interceptors for the API client.
 */

export interface RequestInterceptor {
  onRequest?: (config: RequestInit) => RequestInit | Promise<RequestInit>;
  onRequestError?: (error: Error) => Promise<Error>;
}

export interface ResponseInterceptor {
  onResponse?: <T>(response: Response, data: T) => T | Promise<T>;
  onResponseError?: (error: Error) => Promise<Error>;
}

class InterceptorManager {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  addRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
    return () => {
      const index = this.requestInterceptors.indexOf(interceptor);
      if (index > -1) {
        this.requestInterceptors.splice(index, 1);
      }
    };
  }

  addResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
    return () => {
      const index = this.responseInterceptors.indexOf(interceptor);
      if (index > -1) {
        this.responseInterceptors.splice(index, 1);
      }
    };
  }

  async executeRequestInterceptors(config: RequestInit): Promise<RequestInit> {
    let modifiedConfig = config;
    for (const interceptor of this.requestInterceptors) {
      if (interceptor.onRequest) {
        try {
          modifiedConfig = await interceptor.onRequest(modifiedConfig);
        } catch (error) {
          if (interceptor.onRequestError) {
            await interceptor.onRequestError(error as Error);
          }
          throw error;
        }
      }
    }
    return modifiedConfig;
  }

  async executeResponseInterceptors<T>(response: Response, data: T): Promise<T> {
    let modifiedData = data;
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onResponse) {
        try {
          modifiedData = await interceptor.onResponse(response, modifiedData);
        } catch (error) {
          if (interceptor.onResponseError) {
            await interceptor.onResponseError(error as Error);
          }
          throw error;
        }
      }
    }
    return modifiedData;
  }

  async handleResponseError(error: Error): Promise<Error> {
    let modifiedError = error;
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onResponseError) {
        modifiedError = await interceptor.onResponseError(modifiedError);
      }
    }
    return modifiedError;
  }
}

export const interceptorManager = new InterceptorManager();

// Common interceptors

/**
 * Add authentication token to requests
 */
export const authInterceptor: RequestInterceptor = {
  onRequest: (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      const headers = new Headers(config.headers);
      headers.set('Authorization', `Bearer ${token}`);
      return { ...config, headers };
    }
    return config;
  },
};

/**
 * Log requests in development
 */
export const loggingInterceptor: RequestInterceptor & ResponseInterceptor = {
  onRequest: (config) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[API Request]', config);
    }
    return config;
  },
  onResponse: (response, data) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[API Response]', response.status, data);
    }
    return data;
  },
};

/**
 * Refresh token on 401 responses
 */
export const refreshTokenInterceptor: ResponseInterceptor = {
  onResponseError: async (error) => {
    // TODO: Implement token refresh logic
    // if (error.message.includes('401')) {
    //   const newToken = await refreshAccessToken();
    //   // Retry the original request with new token
    // }
    return error;
  },
};
