# app/repositories/user_repository.py
#Maneja las operaciones de la base de datos relacionadas con los usuarios
from sqlmodel import Session, select
from app.models.user import User
from app.schemas.user import UserCreate
import bcrypt
import logging

logger = logging.getLogger(__name__)

class UserRepository:
    def __init__(self, session: Session):
        self.session = session

    def create_user(self, user: UserCreate) -> User:
        # Usar bcrypt directamente
        password_bytes = user.password.encode('utf-8')
        salt = bcrypt.gensalt()
        hashed_password = bcrypt.hashpw(password_bytes, salt)
        hashed_password_str = hashed_password.decode('utf-8')
        
        db_user = User(
            username=user.username,
            email=user.email,
            hashed_password=hashed_password_str
        )
        self.session.add(db_user)
        self.session.commit()
        self.session.refresh(db_user)
        return db_user

    def get_user_by_username(self, username: str):
        statement = select(User).where(User.username == username)
        return self.session.exec(statement).first()

    def get_user_by_email(self, email: str):
        statement = select(User).where(User.email == email)
        return self.session.exec(statement).first()

    def get_user_by_id(self, user_id: int):
        return self.session.get(User, user_id)

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        try:
            # Asegurarse de que la contraseña hasheada esté en formato correcto
            if hashed_password.startswith('$2b$'):
                password_bytes = plain_password.encode('utf-8')
                hashed_bytes = hashed_password.encode('utf-8')
                return bcrypt.checkpw(password_bytes, hashed_bytes)
            else:
                # Si el hash no es de bcrypt, devolver False
                logger.warning(f"Hash format not recognized: {hashed_password[:10]}...")
                return False
        except Exception as e:
            logger.error(f"Password verification error: {e}")
            return False