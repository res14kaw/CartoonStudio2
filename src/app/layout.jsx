import './globals.css';
import './workflow.css';

export const metadata = {
  title: 'Cartoon Studio',
  description: 'Create, review and publish polished animated sitcom episodes.',
};

export default function Layout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}
