"""
CyberGuard AI — AI Chat Router
Endpoint for the AI Assistant powered by Google Gemini.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas import ChatRequest, ChatResponse, TokenData
from app.services import get_ai_response
from app.utils import get_current_user_token

router = APIRouter(prefix="/ai", tags=["AI Assistant"])


@router.post(
    "/chat",
    response_model=ChatResponse,
    summary="Send a message to the CyberGuard AI Assistant",
)
async def chat(
    request: ChatRequest,
    token_data: TokenData = Depends(get_current_user_token),
):
    """
    Send a message to the Gemini-powered cybersecurity AI assistant.
    Requires a valid JWT token. Conversation history can be passed
    to maintain context across multiple messages.
    """
    try:
        return await get_ai_response(request)
    except RuntimeError as e:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(e),
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"AI service error: {str(e)}",
        )
