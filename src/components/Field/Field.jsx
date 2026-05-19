import { useDispatch } from "react-redux";
import { FieldLayout } from "./FieldLayout";
import { makeMove } from "../../store/actions";

export const Field = ({ field, isGameEnded, winInd }) => {
  const dispatch = useDispatch();

  const handleGameClick = (ind) => {
    dispatch(makeMove(ind));
  };

  return <FieldLayout field={field} handleGameClick={handleGameClick} isGameEnded={isGameEnded} winInd={winInd} />;
};
