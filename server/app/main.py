"""shelly-chat API.

Runs on the NAS next to Postgres. It reads the documents folder, stores the
document index and the conversations, and answers vector searches - but never
talks to a language model. The browser does that with Ollama on the user's
own machine.
"""

import logging
import os
import re
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app import __version__, db
from app.migrations import run_migrations
from app.routes import chat, conversations, files, index, indexes, settings

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Migrations before the first request is served.
    run_migrations()
    db.open_pool()
    yield
    db.close_pool()


app = FastAPI(title="shelly-chat", version=__version__, lifespan=lifespan)


def app_version(value: str | None, fallback: str) -> str:
    """The release that runs: APP_VERSION from the deploy (a full commit shortened
    to 7 characters), else the package version of a local run."""
    version = (value or "").strip()
    if not version:
        return fallback
    return version[:7] if re.fullmatch(r"[0-9a-fA-F]{40}", version) else version


@app.get("/api/health")
def health():
    return {"status": "ok", "version": app_version(os.getenv("APP_VERSION"), __version__)}


app.include_router(chat.router)
app.include_router(conversations.router)
app.include_router(index.router)
app.include_router(indexes.router)
app.include_router(settings.router)
app.include_router(files.router)
