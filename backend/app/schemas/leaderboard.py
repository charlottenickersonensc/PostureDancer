from pydantic import BaseModel, Field


class LeaderboardEntry(BaseModel):
    rank: int = Field(ge=1)
    username: str
    score_total: int = Field(ge=0)
    accuracy: float = Field(ge=0, le=1)
    max_combo: int = Field(ge=0)
