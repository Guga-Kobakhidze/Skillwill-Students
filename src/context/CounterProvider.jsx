import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const CounterContext = createContext(undefined);

const CounterProvider = ({ children }) => {
  const [counter, setCounter] = useState(0);

  const handleIncrement = useCallback(() => setCounter((prev) => prev + 1), []);
  const handleDecrement = useCallback(() => setCounter((prev) => prev - 1), []);

  const handleReset = useCallback(() => setCounter(0), []);

  const value = useMemo(() => {
    return {
      counter,
      handleIncrement,
      handleDecrement,
      handleReset,
    };
  }, [counter, handleIncrement, handleDecrement, handleReset]);

  return (
    <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
  );
};

const useCounter = () => {
  const context = useContext(CounterContext);

  if (!context)
    throw new Error("useCounter must be used within a CounterProvider");

  return context;
};

export { useCounter, CounterProvider };
