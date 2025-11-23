# app/routers/auth_router.py
#Maneja las rutas de autenticación de usuarios, incluyendo registro e inicio de sesión.
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session
from app.core.database import get_session
from app.schemas.user import UserCreate, UserLogin, UserResponse
from app.services.user_service import UserService
from app.repositories.user_repository import UserRepository
from jose import JWTError, jwt
from app.core.config import settings
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
#crea un roken de acceso con expiración
def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=30)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)
    return encoded_jwt

@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, session: Session = Depends(get_session)):
    user_repository = UserRepository(session)
    user_service = UserService(user_repository)
    
    try:
        db_user = user_service.create_user(user)
        return UserResponse(
            id=db_user.id,
            username=db_user.username,
            email=db_user.email,
            is_admin=db_user.is_admin
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
#verifica credenciales y genera token de acceso
@router.post("/login")
def login(login_data: UserLogin, session: Session = Depends(get_session)):
    try:
        user_repository = UserRepository(session)
        user_service = UserService(user_repository)
        
        logger.info(f"Attempting login for user: {login_data.username}")
        
        user = user_service.authenticate_user(login_data.username, login_data.password)
        
        if not user:
            logger.warning(f"Failed login attempt for user: {login_data.username}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password"
            )
        
        # Crear token de acceso
        access_token = create_access_token(
            data={"sub": user.username, "user_id": user.id}
        )
        
        logger.info(f"Successful login for user: {user.username}")
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": UserResponse(
                id=user.id,
                username=user.username,
                email=user.email,
                is_admin=user.is_admin
            )
        }
        
    except HTTPException:
        # Re-lanzar excepciones HTTP conocidas
        raise
    except Exception as e:
        logger.error(f"Unexpected error during login: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error during login"
        )