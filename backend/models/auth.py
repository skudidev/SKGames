"""Auth request/response models for local username/password login."""

from __future__ import annotations

from pydantic import BaseModel, Field


class RegisterRequest(BaseModel):
    name: str = Field(min_length=1, max_length=40)
    username: str = Field(min_length=1, max_length=24)
    password: str = Field(min_length=1, max_length=8)


class LoginRequest(BaseModel):
    username: str = Field(min_length=1, max_length=24)
    password: str = Field(min_length=1, max_length=8)


class AuthUser(BaseModel):
    name: str
    username: str


class AuthResponse(BaseModel):
    token: str
    user: AuthUser
