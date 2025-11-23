# app/core/config.py
#Maneja la configuración básica de la aplicación 
#Guarda los ajustes goblales como claves, conexión a la base de datos y parámetros del token JWT.
import os

class Settings:
    # JWT Configuration
    secret_key: str = os.getenv("SECRET_KEY", "your-super-secret-key-change-this-in-production-12345")
    algorithm: str = os.getenv("ALGORITHM", "HS256")
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))
    
    # Database Configuration
    database_url: str = os.getenv("DATABASE_URL", "mysql+pymysql://educart_user:educart_password@mariadb:3306/educart")

settings = Settings()