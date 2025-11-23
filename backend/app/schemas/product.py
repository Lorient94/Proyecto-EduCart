# app/schemas/product.py
#Modelos Pydantic para validar y definir forma de datos
from pydantic import BaseModel
from typing import Optional
from app.models.product import Category

class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    category: Category
    image_url: str
    stock: int

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    category: Optional[Category] = None
    image_url: Optional[str] = None
    rating: Optional[float] = None
    stock: Optional[int] = None

class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    category: Category
    image_url: str
    rating: float
    stock: int

    class Config:
        orm_mode = True