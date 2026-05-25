from fastapi import Depends
from .auth import get_current_user


def get_current_active_user(current_user: dict = Depends(get_current_user)) -> dict:
    return current_user
