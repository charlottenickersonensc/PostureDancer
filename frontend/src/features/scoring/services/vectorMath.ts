export type Vector3 = {
  x: number;
  y: number;
  z: number;
};

export function createVector3(startPoint: Vector3, endPoint: Vector3): Vector3 {
  return {
    x: endPoint.x - startPoint.x,
    y: endPoint.y - startPoint.y,
    z: endPoint.z - startPoint.z,
  };
}

export function dotProduct(leftVector: Vector3, rightVector: Vector3): number {
  return leftVector.x * rightVector.x + leftVector.y * rightVector.y + leftVector.z * rightVector.z;
}

export function vectorMagnitude(vector: Vector3): number {
  return Math.sqrt(vector.x ** 2 + vector.y ** 2 + vector.z ** 2);
}

export function cosineSimilarity(leftVector: Vector3, rightVector: Vector3): number {
  const denominator = vectorMagnitude(leftVector) * vectorMagnitude(rightVector);
  if (denominator === 0) {
    return 0;
  }

  return dotProduct(leftVector, rightVector) / denominator;
}

export function clampSimilarityToUnitInterval(rawSimilarity: number): number {
  return Math.max(0, Math.min(1, rawSimilarity));
}
