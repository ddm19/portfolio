import type { ComponentType } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Header from 'components/Header/Header';
import Footer from 'components/Footer/Footer';
import RouterProvider from 'router/RouterProvider';
import type { RouteId } from 'router/routes';

interface AppProps {
  initialRoute: RouteId;
  initialPage: ComponentType;
}

export default function App({ initialRoute, initialPage }: AppProps) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider initialRoute={initialRoute} initialPage={initialPage}>
          {(Page) => (
            <>
              <Header />
              <main>
                <Page />
              </main>
              <Footer />
            </>
          )}
        </RouterProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
