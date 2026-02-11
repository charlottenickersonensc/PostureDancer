from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_auth_register_returns_bearer_token_shape() -> None:
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "student@posturedancer.dev", "password": "password123"},
    )
    assert response.status_code == 200
    body = response.json()
    assert body["token_type"] == "bearer"
    assert body["access_token"].startswith("registered:")


def test_song_list_returns_non_empty_catalog() -> None:
    response = client.get("/api/v1/songs")
    assert response.status_code == 200
    songs = response.json()
    assert len(songs) == 1
    assert songs[0]["id"] == "song-demo-1"


def test_run_submission_returns_accepted_status() -> None:
    response = client.post(
        "/api/v1/runs",
        json={
            "song_id": "song-demo-1",
            "difficulty": "normal",
            "score_total": 123456,
            "accuracy": 0.9,
            "max_combo": 87,
            "client_version": "0.1.0",
        },
    )
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "accepted"
    assert isinstance(body["run_id"], str)


def test_leaderboard_supports_weekly_period_filter() -> None:
    response = client.get("/api/v1/leaderboard", params={"period": "weekly"})
    assert response.status_code == 200
    rows = response.json()
    assert rows[0]["rank"] == 1
