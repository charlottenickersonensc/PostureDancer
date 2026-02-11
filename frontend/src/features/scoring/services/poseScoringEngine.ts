import { coreJointVectorDefinitions } from "../domain/jointVectorDefinitions";
import type {
  FrameScoringInput,
  FrameScoringResult,
  Judgment,
  PoseLandmark,
  ScoringConfiguration,
} from "../domain/scoringTypes";
import {
  clampSimilarityToUnitInterval,
  cosineSimilarity,
  createVector3,
} from "./vectorMath";

const defaultScoringConfiguration: ScoringConfiguration = {
  confidenceThreshold: 0.5,
  smoothingFactor: 0.35,
  perfectThreshold: 0.95,
  goodThreshold: 0.85,
};

function hasReliableLandmarkVisibility(
  playerStartLandmark: PoseLandmark,
  playerEndLandmark: PoseLandmark,
  referenceStartLandmark: PoseLandmark,
  referenceEndLandmark: PoseLandmark,
  confidenceThreshold: number,
): boolean {
  return (
    playerStartLandmark.visibility >= confidenceThreshold &&
    playerEndLandmark.visibility >= confidenceThreshold &&
    referenceStartLandmark.visibility >= confidenceThreshold &&
    referenceEndLandmark.visibility >= confidenceThreshold
  );
}

function resolveJudgment(
  smoothedSimilarity: number,
  perfectThreshold: number,
  goodThreshold: number,
): Judgment {
  if (smoothedSimilarity >= perfectThreshold) {
    return "Perfect";
  }

  if (smoothedSimilarity >= goodThreshold) {
    return "Good";
  }

  return "Miss";
}

function calculateScoreDelta(judgment: Judgment, updatedCombo: number): number {
  if (judgment === "Miss") {
    return 0;
  }

  const baseScoreByJudgment: Record<Exclude<Judgment, "Miss">, number> = {
    Perfect: 1000,
    Good: 600,
  };

  const comboMultiplier = 1 + Math.min(updatedCombo, 100) * 0.01;
  return Math.round(baseScoreByJudgment[judgment] * comboMultiplier);
}

export function scorePoseFrame(
  frameScoringInput: FrameScoringInput,
  scoringConfiguration: ScoringConfiguration = defaultScoringConfiguration,
): FrameScoringResult {
  let weightedSimilarityTotal = 0;
  let totalWeightUsed = 0;

  for (const jointVectorDefinition of coreJointVectorDefinitions) {
    const playerStartLandmark = frameScoringInput.playerLandmarks[jointVectorDefinition.startLandmarkIndex];
    const playerEndLandmark = frameScoringInput.playerLandmarks[jointVectorDefinition.endLandmarkIndex];
    const referenceStartLandmark =
      frameScoringInput.referenceLandmarks[jointVectorDefinition.startLandmarkIndex];
    const referenceEndLandmark = frameScoringInput.referenceLandmarks[jointVectorDefinition.endLandmarkIndex];

    if (!playerStartLandmark || !playerEndLandmark || !referenceStartLandmark || !referenceEndLandmark) {
      continue;
    }

    const hasEnoughConfidence = hasReliableLandmarkVisibility(
      playerStartLandmark,
      playerEndLandmark,
      referenceStartLandmark,
      referenceEndLandmark,
      scoringConfiguration.confidenceThreshold,
    );

    if (!hasEnoughConfidence) {
      continue;
    }

    const playerJointVector = createVector3(playerStartLandmark, playerEndLandmark);
    const referenceJointVector = createVector3(referenceStartLandmark, referenceEndLandmark);
    const jointSimilarity = clampSimilarityToUnitInterval(
      cosineSimilarity(playerJointVector, referenceJointVector),
    );

    weightedSimilarityTotal += jointSimilarity * jointVectorDefinition.weight;
    totalWeightUsed += jointVectorDefinition.weight;
  }

  const rawSimilarity = totalWeightUsed > 0 ? weightedSimilarityTotal / totalWeightUsed : 0;

  const smoothedSimilarity =
    frameScoringInput.previousSmoothedSimilarity * (1 - scoringConfiguration.smoothingFactor) +
    rawSimilarity * scoringConfiguration.smoothingFactor;

  const judgment = resolveJudgment(
    smoothedSimilarity,
    scoringConfiguration.perfectThreshold,
    scoringConfiguration.goodThreshold,
  );

  const updatedCombo = judgment === "Miss" ? 0 : frameScoringInput.currentCombo + 1;
  const scoreDelta = calculateScoreDelta(judgment, updatedCombo);

  return {
    rawSimilarity,
    smoothedSimilarity,
    judgment,
    scoreDelta,
    updatedCombo,
    usedWeight: totalWeightUsed,
  };
}
