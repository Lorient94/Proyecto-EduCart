# app/routers/product_router.py
#Maneja las rutas relacionadas con los productos,
#operaciones CRUD y filtrado por categoría.
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from typing import List
from app.core.database import get_session
from app.core.dependencies import get_current_user, get_current_admin
from app.schemas.product import ProductCreate, ProductResponse, ProductUpdate
from app.services.product_service import ProductService
from app.repositories.product_repository import ProductRepository
from app.models.user import User
from app.models.product import Product

router = APIRouter()
#crea una instancia del servicio de productos
def get_product_service(session: Session = Depends(get_session)) -> ProductService:
    product_repository = ProductRepository(session)
    return ProductService(product_repository)

@router.get("/", response_model=List[ProductResponse])
def get_products(
    category: str = None,
    product_service: ProductService = Depends(get_product_service)
):
    if category:
        products = product_service.get_products_by_category(category)
    else:
        products = product_service.get_all_products()
    return products

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(
    product_id: int,
    product_service: ProductService = Depends(get_product_service)
):
    product = product_service.get_product_by_id(product_id)
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product

#Rutas para admins (Solo un usuario con is_admin=True puede usarlas)
@router.post("/", response_model=ProductResponse)
def create_product(
    product: ProductCreate,
    product_service: ProductService = Depends(get_product_service),
    admin: User = Depends(get_current_admin)
):
    return product_service.create_product(product)

@router.put("/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_update: ProductUpdate,
    product_service: ProductService = Depends(get_product_service),
    admin: User = Depends(get_current_admin)
):
    product = product_service.update_product(product_id, product_update)
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product

@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    product_service: ProductService = Depends(get_product_service),
    admin: User = Depends(get_current_admin)
):
    success = product_service.delete_product(product_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return {"message": "Product deleted successfully"}