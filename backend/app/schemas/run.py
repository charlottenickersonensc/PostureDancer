from typing import Literal

from pydantic import BaseModel, Field


class RunSubmissionRequest(BaseModel):
    song_id: str = Field(min_length=1)
    difficulty: Literal["easy", "normal", "hard", "expert"]
    score_total: int = Field(ge=0)
    accuracy: float = Field(ge=0, le=1)
    max_combo: int = Field(ge=0)
    client_version: str = Field(min_length=1)


class RunSubmissionResponse(BaseModel):
    run_id: str
    status: Literal["accepted"]
