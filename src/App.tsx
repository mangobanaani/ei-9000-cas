import { CalcProvider } from '@/store/CalcContext';
import { Calculator } from '@/components/Calculator/Calculator';
import '@/styles/global.css';

export default function App() {
  return (
    <CalcProvider>
      <Calculator />
    </CalcProvider>
  );
}
