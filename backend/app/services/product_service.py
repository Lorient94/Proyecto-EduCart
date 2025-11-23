# app/services/product_service.py
#Lógica de negocio, establece las reglas para manejar productos
#entre las rutas y el repositorio
from typing import List, Optional
from app.repositories.product_repository import ProductRepository
from app.schemas.product import ProductCreate, ProductUpdate
from app.models.product import Product
#se crea una instancia del servicio de productos
#recibe el repositorio (conectado a la base de datos)
class ProductService:
    def __init__(self, product_repository: ProductRepository):
        self.product_repository = product_repository

    def get_all_products(self) -> List[Product]:
        return self.product_repository.get_all_products()

    def get_product_by_id(self, product_id: int) -> Optional[Product]:
        return self.product_repository.get_product_by_id(product_id)

    def create_product(self, product: ProductCreate) -> Product:
        return self.product_repository.create_product(product)

    def update_product(self, product_id: int, product_update: ProductUpdate) -> Optional[Product]:
        return self.product_repository.update_product(product_id, product_update)

    def delete_product(self, product_id: int) -> bool:
        return self.product_repository.delete_product(product_id)

    def get_products_by_category(self, category: str) -> List[Product]:
        return self.product_repository.get_products_by_category(category)