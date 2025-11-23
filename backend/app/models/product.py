# app/models/product.py
from sqlmodel import SQLModel, Field
from typing import Optional
from enum import Enum

class Category(str, Enum):
    BOOKS = "Books"
    TECH_GADGETS = "Tech Gadgets"
    STATIONERY = "Stationery"
    WORKSPACE = "Workspace"

class Product(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    description: str
    price: float = Field(ge=0)
    category: Category
    image_url: str
    rating: float = Field(default=0.0, ge=0, le=5)
    stock: int = Field(default=0, ge=0)