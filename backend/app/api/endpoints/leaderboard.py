from typing import Literal

from fastapi import APIRouter, Query

from app.schemas.leaderboard import LeaderboardEntry

router = APIRouter()


@router.get("", response_model=list[LeaderboardEntry])
def get_leaderboard(
    period: Literal["all", "weekly"] = Query(default="all"),
) -> list[LeaderboardEntry]:
    _ = period
    return [
        LeaderboardEntry(
            rank=1,
            username="coach-demo",
            score_total=983210,
            accuracy=0.972,
            max_combo=320,
        )
    ]
