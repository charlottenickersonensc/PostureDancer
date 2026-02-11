import uuid

from fastapi import APIRouter

from app.schemas.run import RunSubmissionRequest, RunSubmissionResponse

router = APIRouter()


@router.post("", response_model=RunSubmissionResponse)
def submit_run(payload: RunSubmissionRequest) -> RunSubmissionResponse:
    _ = payload
    return RunSubmissionResponse(run_id=str(uuid.uuid4()), status="accepted")
