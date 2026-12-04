from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from config.database import obtener_db
from schemas.producto import ProductoCreate, ProductoResponse
from controllers import producto_controller

NO_ENCONTRADO = {404: {"description": "Producto no encontrado", "content": {"application/json": {"example": {"detail": "Producto no encontrado"}}}}}

router = APIRouter(
    prefix="/productos",
    tags=["Productos"]
)

@router.get("", response_model=list[ProductoResponse], summary="Listar productos")
def listar_productos(db:Session = Depends(obtener_db)):
    return producto_controller.obtener_productos(db)

@router.get("/{codigo}", response_model=ProductoResponse, summary="Consultar producto", responses=NO_ENCONTRADO)
def buscar_producto(codigo: int, db: Session = Depends(obtener_db)):
    producto = producto_controller.obtener_productos_id(db, codigo)

    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    return producto

@router.post("", response_model=ProductoResponse, status_code=201, summary="Registrar producto", response_description="Producto registrado")
def registrar_producto(datos: ProductoCreate, db: Session = Depends(obtener_db)):
    return producto_controller.crear_producto(db, datos)


@router.put("/{codigo}", response_model=ProductoResponse, summary="Actualizar producto", responses=NO_ENCONTRADO)
def modificar_producto(codigo: int, datos: ProductoCreate, db: Session = Depends(obtener_db)):
    producto = producto_controller.actualizar_producto(db, codigo, datos)

    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    return producto


@router.delete("/{codigo}", summary="Eliminar producto", responses=NO_ENCONTRADO, response_model=dict[str, str])
def borrar_producto(codigo: int, db: Session = Depends(obtener_db)):
    producto = producto_controller.eliminar_producto(db, codigo)

    if producto is None:
        raise HTTPException(status_code=404, detail="Producto no encontrado")

    return {"mensaje": "Producto eliminado correctamente"}
