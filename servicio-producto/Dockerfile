# Etapa 1: instalar dependencias
FROM python:3.12-slim AS build
WORKDIR /build
COPY requeriments requirements.txt
RUN python -m venv /opt/venv && /opt/venv/bin/pip install --no-cache-dir -r requirements.txt

# Etapa 2: ejecutar FastAPI
FROM python:3.12-slim
WORKDIR /app
COPY --from=build /opt/venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
COPY main.py .
COPY config config
COPY controllers controllers
COPY models models
COPY router router
COPY schemas schemas
EXPOSE 3002
CMD ["uvicorn","main:app","--host","0.0.0.0","--port","3002"]
