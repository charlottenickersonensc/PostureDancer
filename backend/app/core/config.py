from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    project_name: str = "PostureDancer API"
    api_version: str = "0.1.0"
    api_prefix: str = "/api/v1"
    jwt_secret: str = "replace-me"
    access_token_expiration_minutes: int = 60
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/posturedancer"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
