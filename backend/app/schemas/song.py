from pydantic import BaseModel


class SongSummary(BaseModel):
    id: str
    title: str
    artist: str
    duration_ms: int
