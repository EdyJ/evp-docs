FROM python:3.15-slim AS build

WORKDIR /docs
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY zensical.toml .
COPY docs docs
RUN zensical build --clean


FROM lipanski/docker-static-website:latest

COPY --from=build /docs/site .
CMD ["/busybox-httpd", "-f", "-v", "-p", "3001"]
