# app/main.py
#inicializa la aplicación FastAPI, 
# crea las tablas de base de datos 
# y conecta los routers
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import create_db_and_tables
from app.routers import product_router, auth_router

app = FastAPI(title="EduCart API", version="1.0.0")
#Configuracion para permitir que la API reciba peticiones desde el frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.get("/")
def read_root():
    return {"status": "OK", "message": "EduCart API is running"}

app.include_router(auth_router.router, prefix="/auth", tags=["auth"])
app.include_router(product_router.router, prefix="/products", tags=["products"])