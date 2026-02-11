from fastapi import APIRouter

from app.schemas.auth import AuthTokenResponse, LoginRequest, RegisterRequest

router = APIRouter()


@router.post("/register", response_model=AuthTokenResponse)
def register(payload: RegisterRequest) -> AuthTokenResponse:
    return AuthTokenResponse(access_token=f"registered:{payload.email}")


@router.post("/login", response_model=AuthTokenResponse)
def login(payload: LoginRequest) -> AuthTokenResponse:
    return AuthTokenResponse(access_token=f"logged-in:{payload.email}")


@router.get("/me")
def me() -> dict[str, str]:
    return {"email": "demo-user@posturedancer.dev"}
