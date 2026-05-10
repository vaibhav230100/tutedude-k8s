FROM python:3.9-slim
WORKDIR /app

ARG MONGO_URI=mongodb://admin:password@localhost:27017/namesdb?authSource=admin
ENV MONGO_URI=$MONGO_URI

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "5000"]


# docker build --build-arg MONGO_URI=mongodb://admin:password@localhost:27017/namesdb?authSource=admin .


# docker build --build-arg MONGO_URI=mongodb://admin:password@localhost:27017/namesdb?authSource=admin .


