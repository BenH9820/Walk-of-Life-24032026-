import { useEffect, useState } from 'react';

// reCAPTCHA is DISABLED - returning mock functions
// To re-enable, get valid keys from https://www.google.com/recaptcha/admin

export function useRecaptcha() {
  const [isReady, setIsReady] = useState(true);

  const executeRecaptcha = async (action: string): Promise<string | null> => {
    // reCAPTCHA disabled - return a mock token
    console.log('reCAPTCHA disabled, skipping verification for action:', action);
    return 'disabled';
  };

  return { isReady, executeRecaptcha };
}
