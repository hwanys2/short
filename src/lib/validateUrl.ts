export function isValidOriginalUrl(originalUrl: string): boolean {
  try {
    // eslint-disable-next-line no-new
    new URL(originalUrl);
    return true;
  } catch {
    return /^(https?:\/\/)?([\da-z가-힣.-]+)\.([a-z가-힣.]{2,6})([/\w가-힣.-]*)*\/?$/i.test(
      originalUrl
    );
  }
}
