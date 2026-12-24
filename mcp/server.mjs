import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'

const API = 'https://api.cars-base.ru'
const token = process.env.CARS_BASE_TOKEN?.trim() || 'test'
const MAX_RESPONSE = 256 * 1024

// No user-supplied URLs, credentials in tool arguments, file downloads, SQL, or writes.
async function callApi(path, params = {}, authenticated = true) {
  const url = new URL(path, API)
  if (url.origin !== API) throw new Error('Invalid endpoint')
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }
  if (authenticated) url.searchParams.set('token', token)
  try {
    const response = await fetch(url, {
      method: 'GET', redirect: 'error', headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    })
    if (!response.ok) {
      await response.body?.cancel()
      if (response.status === 401 || response.status === 403) {
        return { error: 'Access denied. Check the configured Cars Base API key and subscription.' }
      }
      if (response.status === 429) return { error: 'Rate limited. Wait before retrying.' }
      return { error: `Cars Base API returned HTTP ${response.status}.` }
    }
    const reader = response.body?.getReader()
    if (!reader) return { error: 'Empty API response.' }
    const chunks = []
    let size = 0
    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        size += value.byteLength
        if (size > MAX_RESPONSE) {
          await reader.cancel()
          return { error: 'Response exceeds the MCP size limit. Request fewer rows.' }
        }
        chunks.push(Buffer.from(value))
      }
    } finally {
      reader.releaseLock()
    }
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (data?.error) return { error: 'API rejected the request. Check the selected identifiers and access key.' }
    // Never include key material in errors or tool results, even if an upstream response echoed it.
    const serialized = JSON.stringify(data).replaceAll(token === 'test' ? '\u0000' : token, '[redacted]')
    return { serialized }
  } catch {
    // Fetch exceptions can include the URL (which contains the key). Never expose them.
    return { error: 'Cars Base API is unavailable or did not return valid JSON. Try again later.' }
  }
}

const server = new McpServer({ name: 'cars-base', version: '0.1.0' })
const id = z.string().trim().min(1).max(160).regex(/^[A-Za-z0-9_\-.:]+$/)
const page = {
  page: z.number().int().min(1).max(100000).default(1).describe('Page number starting at 1'),
  pageSize: z.number().int().min(1).max(25).default(10).describe('Up to 25 catalogue records per call')
}
const hints = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true }

function register(name, title, description, schema, execute) {
  server.registerTool(name, { title, description, inputSchema: schema, annotations: hints }, async args => {
    let result
    try { result = await execute(args) } catch { result = { error: 'Invalid Cars Base request.' } }
    if (result.error) return { isError: true, content: [{ type: 'text', text: result.error }] }
    return { content: [{ type: 'text', text: result.serialized }] }
  })
}
register('catalog_status', 'Catalogue status', 'Public release date and aggregate catalogue counts.', {}, () => callApi('/status', {}, false))
register('list_marks', 'List makes', 'List car makes. Demo access is restricted to the existing 50-make demo.', page, args => callApi('/marks', { ...args, sort_by: 'id' }))
register('list_models', 'List models', 'List models for a specific make ID from list_marks.', { mark_id: id, ...page }, args => callApi('/models', { ...args, sort_by: 'id' }))
register('list_generations', 'List generations', 'List generations for a model ID from list_models.', { model_id: id, ...page }, args => callApi('/generations', { ...args, sort_by: 'id' }))
register('list_configurations', 'List configurations', 'List body configurations for a generation ID from list_generations.', { generation_id: id, ...page }, args => callApi('/configurations', { ...args, sort_by: 'id' }))
register('list_modifications', 'List modifications', 'List modifications or trims for a configuration ID from list_configurations.', { configuration_id: id, ...page }, args => callApi('/modifications', { ...args, sort_by: 'id' }))
register('get_modification_details', 'Modification details', 'Return technical specifications and options for one modification ID. Missing data is not inferred.', { modification_id: id }, ({ modification_id }) => callApi(`/modifications/${encodeURIComponent(modification_id)}/details`))

await server.connect(new StdioServerTransport())
