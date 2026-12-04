from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse
from config.database import engine, Base
from router.productor_router import router as producto_router

import os
ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
ENABLE_DOCS = ENVIRONMENT == "development"

app = FastAPI(
    title="API Servicio Producto",
    description="Operaciones para gestionar productos",
    version="1.0.0",
    redirect_slashes=False,
    docs_url="/docs" if ENABLE_DOCS else None,
    openapi_url="/openapi.json" if ENABLE_DOCS else None,
    swagger_ui_oauth2_redirect_url=None,
    redoc_url="/redoc" if ENABLE_DOCS else None,
)
Base.metadata.create_all(bind=engine)
app.include_router(producto_router, prefix="/api")


@app.middleware("http")
async def documentacion_en_navegador(request: Request, call_next):
    if request.method == "GET" and request.url.path == "/api/productos":
        if ENABLE_DOCS and "text/html" in request.headers.get("accept", ""):
            return RedirectResponse("/docs", headers={"Vary": "Accept"})
        response = await call_next(request)
        response.headers["Vary"] = "Accept"
        return response
    return await call_next(request)


@app.get("/")
def inicio():
    return {"mensaje": "Servicio producto ejecutandose"}
