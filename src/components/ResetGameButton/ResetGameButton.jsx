import { useDispatch } from "react-redux";
import { ResetGameButtonLayout } from "./ResetGameButtonLayout";
import { resetGame } from "../../store/actions";

export const ResetGameButton = () => {
  const dispatch = useDispatch();

  const handleResetGame = () => {
    dispatch(resetGame());
  };

  return <ResetGameButtonLayout handleResetGame={handleResetGame} />;
};
