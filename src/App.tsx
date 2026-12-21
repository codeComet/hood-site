import {useEffect} from 'react';
import {Footer, Header} from './components/Chrome';
import {DayPath} from './components/DayPath';
import {Download} from './components/Download';
import {NotchStage} from './components/NotchStage';
import {Plans} from './components/Plans';
import {Tools} from './components/Tools';
import {Why} from './components/Why';
import {useReducedMotion} from './hooks/useReducedMotion';
import {startScroll} from './lib/scroll';

export default function App() {
  const reduced = useReducedMotion();
  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <>
      <Header />
      <main>
        <NotchStage />
        <Tools />
        <DayPath />
        <Why />
        <Plans />
        <Download />
      </main>
      <Footer />
    </>
  );
}
