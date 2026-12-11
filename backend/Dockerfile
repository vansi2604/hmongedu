# Sử dụng Python 3.12 bản nhẹ (slim)
FROM python:3.12-slim

# Thiết lập thư mục làm việc trong container
WORKDIR /app

# Cài đặt các thư viện hệ thống cần thiết cho psycopg2 (nếu không dùng bản -binary)
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy file requirements trước để tận dụng Docker cache
COPY requirements.txt .

# Cài đặt thư viện Python
RUN pip install --no-cache-dir -r requirements.txt

# Copy toàn bộ mã nguồn vào container
COPY . .

# Thiết lập biến môi trường
ENV PYTHONPATH=/app
ENV PYTHONUNBUFFERED=1

# Expose port 8000
EXPOSE 8000

# Lệnh khởi chạy server (Sử dụng 0.0.0.0 để có thể truy cập từ ngoài container)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
