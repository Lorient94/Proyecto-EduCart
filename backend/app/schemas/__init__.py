# app/schemas/__init__.py
from .user import UserCreate, UserLogin, UserResponse
from .product import ProductCreate, ProductResponse, ProductUpdate

__all__ = [
    "UserCreate", "UserLogin", "UserResponse",
    "ProductCreate", "ProductResponse", "ProductUpdate"
]