# app/services/user_service.py
#Lógica de negocio, establece las reglas para manejar usuarios
#entre las rutas y el repositorio
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate
from app.models.user import User

class UserService:
    def __init__(self, user_repository: UserRepository):
        self.user_repository = user_repository

    def create_user(self, user: UserCreate) -> User:
        #verifica si el usuario o email ya existen
        if self.user_repository.get_user_by_username(user.username):
            raise ValueError("Username already exists")
        
        if self.user_repository.get_user_by_email(user.email):
            raise ValueError("Email already exists")
        
        return self.user_repository.create_user(user)

    def authenticate_user(self, username: str, password: str):
        user = self.user_repository.get_user_by_username(username)
        if not user:
            return False
        if not self.user_repository.verify_password(password, user.hashed_password):
            return False
        return user

    def get_user_by_id(self, user_id: int):
        return self.user_repository.get_user_by_id(user_id)