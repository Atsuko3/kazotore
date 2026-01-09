from pydantic import BaseModel

class AIMessageRequest(BaseModel):
    context: str = 'initial'
    
    # class Config:リクエスト例をSwagger UIに表示するための設定
    class Config:
        json_schema_extra = {
            'example': {
                'context': 'initial'
            }
        }

class AIMessageResponse(BaseModel):    
    message: str
    family_total: int
    consecutive_days: int

    class Config:
        json_schema_extra = {
            'example': {
                'message': '本日も運動を継続していて素晴らしいです！この調子で頑張りましょう💪',
                'family_total': 50
            }
        }
