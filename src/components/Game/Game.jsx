import { useSelector } from "react-redux";
import { GameLayout } from "./GameLayout";

export const Game = () => {
  const currentPlayer = useSelector((state) => state.currentPlayer);
  const isGameEnded = useSelector((state) => state.isGameEnded);
  const isDraw = useSelector((state) => state.isDraw);
  const field = useSelector((state) => state.field);
  const winInd = useSelector((state) => state.winInd);

  return (
    <GameLayout
      currentPlayer={currentPlayer}
      isGameEnded={isGameEnded}
      isDraw={isDraw}
      field={field}
      winInd={winInd}
    />
  );
};
