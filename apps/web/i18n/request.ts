import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async () => {
  // Set to english, but could be dynamic based on request headers or user preferences
  const locale = 'en';

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
