FROM python:3.9
 
WORKDIR /app

# 追加：ビルド引数の定義
ARG DEV=false
 
COPY requirements.txt .
COPY requirements-dev.txt .
 
RUN pip install --no-cache-dir --upgrade -r requirements.txt

RUN pip install --no-cache-dir openai

# 追加：DEV=true の場合のみ dev 用をインストール
RUN if [ "$DEV" = "true" ]; then \
    pip install --no-cache-dir -r requirements-dev.txt; \
    fi

COPY . .

EXPOSE 8000
 
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]