from fastapi import APIRouter

from app.schemas.song import SongSummary

router = APIRouter()


@router.get("", response_model=list[SongSummary])
def list_songs() -> list[SongSummary]:
    return [
        SongSummary(
            id="song-demo-1",
            title="Demo Groove",
            artist="PostureDancer Coach",
            duration_ms=95000,
        )
    ]
