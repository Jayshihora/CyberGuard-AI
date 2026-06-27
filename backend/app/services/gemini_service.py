"""
CyberGuard AI — Google Gemini AI Service
Wraps the Gemini API for the AI Assistant chat feature.
"""

from typing import Optional
import google.generativeai as genai

from app.config import settings
from app.schemas import ChatRequest, ChatResponse

# ── System Prompt ─────────────────────────────────────────────
SYSTEM_PROMPT = """You are CyberGuard AI, an expert cybersecurity analyst assistant.
You help security analysts with:
- Analyzing threats, vulnerabilities, and security incidents
- Explaining CVEs, attack vectors, and security concepts
- Providing remediation advice and best practices
- Interpreting scan results and log data
- Writing security reports and documentation

Always be professional, precise, and security-focused. 
Format technical information clearly. 
If asked about illegal activities, decline politely."""


def _build_gemini_history(history: list) -> list[dict]:
    """Convert chat history to Gemini's expected format."""
    return [
        {"role": msg.role, "parts": [msg.content]}
        for msg in history
    ]


async def get_ai_response(request: ChatRequest) -> ChatResponse:
    """
    Send a message to Gemini and return the AI response.

    Args:
        request: ChatRequest with message and conversation history.

    Returns:
        ChatResponse with the AI's reply.

    Raises:
        RuntimeError if the API key is not configured.
    """
    if not settings.gemini_api_key:
        raise RuntimeError(
            "GEMINI_API_KEY is not configured. "
            "Add it to your .env file to enable AI features."
        )

    # Configure the Gemini client
    genai.configure(api_key=settings.gemini_api_key)

    model = genai.GenerativeModel(
        model_name=settings.gemini_model,
        system_instruction=SYSTEM_PROMPT,
    )

    # Start a chat session with prior history
    chat = model.start_chat(history=_build_gemini_history(request.history))

    # Send the new message
    response = await chat.send_message_async(request.message)

    return ChatResponse(
        reply=response.text,
        model=settings.gemini_model,
    )
