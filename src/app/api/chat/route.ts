import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { createClient } from '@/utils/supabase/server'

export async function POST(req: Request) {
  const { messages, characterId } = await req.json()
  
  // 1. 세션 확인 (필요하다면 활성화)
  const supabase = await createClient()
  /*
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }
  */

  // 2. 성경 인물 시스템 프롬프트 조회
  const { data: character } = await supabase
    .from('characters')
    .select('system_prompt, name')
    .eq('slug', characterId)
    .single()

  const systemPrompt = character?.system_prompt || '당신은 도움이 되는 AI입니다.'

  // 3. Anthropic Claude 스트리밍 텍스트 생성
  // NOTE: @ai-sdk/anthropic v3 ↔ ai v3 버전 불일치 타입 우회
  const result = await streamText({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    model: anthropic('claude-3-5-sonnet-20241022') as any,
    system: systemPrompt,
    messages,
  })

  return result.toTextStreamResponse()
}
