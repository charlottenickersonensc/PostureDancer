import type { JointVectorDefinition } from "./scoringTypes";

export const coreJointVectorDefinitions: ReadonlyArray<JointVectorDefinition> = [
  { id: "left_upper_arm", startLandmarkIndex: 11, endLandmarkIndex: 13, weight: 1.35 },
  { id: "right_upper_arm", startLandmarkIndex: 12, endLandmarkIndex: 14, weight: 1.35 },
  { id: "left_forearm", startLandmarkIndex: 13, endLandmarkIndex: 15, weight: 1.4 },
  { id: "right_forearm", startLandmarkIndex: 14, endLandmarkIndex: 16, weight: 1.4 },
  { id: "left_torso", startLandmarkIndex: 11, endLandmarkIndex: 23, weight: 1.1 },
  { id: "right_torso", startLandmarkIndex: 12, endLandmarkIndex: 24, weight: 1.1 },
  { id: "left_thigh", startLandmarkIndex: 23, endLandmarkIndex: 25, weight: 1.0 },
  { id: "right_thigh", startLandmarkIndex: 24, endLandmarkIndex: 26, weight: 1.0 },
  { id: "left_calf", startLandmarkIndex: 25, endLandmarkIndex: 27, weight: 0.9 },
  { id: "right_calf", startLandmarkIndex: 26, endLandmarkIndex: 28, weight: 0.9 },
];
