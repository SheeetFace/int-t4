import { Stack } from '@mantine/core';
import { MovePicker } from '../components/MovePicker/MovePicker';
import { RoundReveal } from '../components/RoundReveal/RoundReveal';
import { useRound } from '../hooks/useRound';
import styles from './GameScreen.module.css';

export function GameScreen() {
  const { playerMove, computerMove, result, pick, reset } = useRound();

  const isRoundComplete = Boolean(result && playerMove && computerMove);

  return (
    <Stack className={styles.place} gap="xl">
      {isRoundComplete? (
        <RoundReveal
          playerMove={playerMove!}
          computerMove={computerMove!}
          result={result!}
          onReplay={reset}
        />
      ) : (
        <MovePicker onPick={pick} />
      )}
    </Stack>
  );
}