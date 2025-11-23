# app/repositories/product_repository.py
#Maneja las operaciones de la base de datos relacionadas con los productos
from sqlmodel import Session, select
from typing import List, Optional
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate

class ProductRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_all_products(self) -> List[Product]:
        statement = select(Product)
        return self.session.exec(statement).all()

    def get_product_by_id(self, product_id: int) -> Optional[Product]:
        return self.session.get(Product, product_id)

    def create_product(self, product: ProductCreate) -> Product:
        db_product = Product(**product.dict())
        self.session.add(db_product)
        self.session.commit()
        self.session.refresh(db_product)
        return db_product

    def update_product(self, product_id: int, product_update: ProductUpdate) -> Optional[Product]:
        db_product = self.session.get(Product, product_id)
        if db_product:
            update_data = product_update.dict(exclude_unset=True)
            for field, value in update_data.items():
                setattr(db_product, field, value)
            self.session.add(db_product)
            self.session.commit()
            self.session.refresh(db_product)
        return db_product

    def delete_product(self, product_id: int) -> bool:
        db_product = self.session.get(Product, product_id)
        if db_product:
            self.session.delete(db_product)
            self.session.commit()
            return True
        return False

    def get_products_by_category(self, category: str) -> List[Product]:
        statement = select(Product).where(Product.category == category)
        return self.session.exec(statement).all()