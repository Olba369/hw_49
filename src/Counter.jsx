import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./slices/counterSlice";

export const Counter = () => {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  return (
    <div>
      <h1>{value}</h1>
      <button onClick={handleDecrement}>−</button>
      <button onClick={handleIncrement}>+</button>
    </div>
  );
};
