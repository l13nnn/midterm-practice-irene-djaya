import LayoutApp from '../components/layoutApp';

export default function MyApp({ Component, pageProps }) {
  return (
    <LayoutApp>
      <Component {...pageProps} />
    </LayoutApp>
  );
}
