import NotFound from '../not-found';

export const metadata = {
  title: '404 | 숏.한국',
  robots: 'noindex, follow',
};

export default function MissingPage() {
  return <NotFound />;
}
