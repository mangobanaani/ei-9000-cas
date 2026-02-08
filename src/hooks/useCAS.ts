import { useCallback } from 'react';
import { useCalcContext } from '@/store/CalcContext';

export function useCAS() {
  const { casEngine, addCASEntry } = useCalcContext();

  const executeCAS = useCallback(async (command: string) => {
    try {
      const result = await casEngine.execute(command);
      addCASEntry({
        input: command,
        output: result.error || result.output,
        latex: result.error ? result.error : result.latex,
        isError: !!result.error,
      });
      return result;
    } catch (e) {
      const error = (e as Error).message;
      addCASEntry({
        input: command,
        output: error,
        latex: error,
        isError: true,
      });
      return { input: command, output: '', latex: '', error };
    }
  }, [casEngine, addCASEntry]);

  return { executeCAS };
}
