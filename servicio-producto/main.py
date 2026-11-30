from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse
from config.database import engine, Base
from router.productor_router import router as producto_router

app = FastAPI(title="Servicio Producto", version="1.0.0", redirect_slashes=False,
              docs_url="/api/productos/docs", openapi_url="/api/productos/openapi.json",
              swagger_ui_oauth2_redirect_url=None, redoc_url=None)
Base.metadata.create_all(bind=engine)
app.include_router(producto_router, prefix="/api")


@app.middleware("http")
async def documentacion_en_navegador(request: Request, call_next):
    if request.method == "GET" and request.url.path == "/api/productos":
        if "text/html" in request.headers.get("accept", ""):
            return RedirectResponse("/api/productos/docs", headers={"Vary": "Accept"})
        response = await call_next(request)
        response.headers["Vary"] = "Accept"
        return response
    return await call_next(request)


@app.get("/")
def inicio():
    return {"mensaje": "Servicio producto ejecutandose"}
