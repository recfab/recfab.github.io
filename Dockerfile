FROM python:3.8-alpine as builder



RUN apk update \
    && apk add python3-dev \
    gcc \
    libffi-dev \
    libc-dev \
    make

RUN pip install "poetry==1.4.1"

WORKDIR /code
COPY poetry.lock pyproject.toml /code/

RUN poetry config virtualenvs.create false \
    && poetry self update \
    && poetry install --no-interaction

COPY . /code

RUN make dirhtml

FROM nginx:1.23.4

COPY --from=builder /code/build/dirhtml /usr/share/nginx/html
