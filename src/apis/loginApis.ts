type LoginRequest = {
  email: string;
  password: string;
};

type LoginResponse = {
  success: boolean;
  message: string;
  data?: any; // user / token (depends on backend)
};

export const loginUser = async (
  payload: LoginRequest,
): Promise<{
  error: string | null;
  data: LoginResponse | null;
}> => {
  try {
    const response = await fetch(
      'http://3.7.81.243/projects/plie-api/public/api/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    );

    const json: LoginResponse = await response.json();

    if (!json.success) {
      return {
        error: json.message || 'Login failed',
        data: null,
      };
    }

    return {
      error: null,
      data: json,
    };
  } catch (err) {
    console.error('Login API Error:', err);
    return {
      error: 'Network or server error',
      data: null,
    };
  }
};
