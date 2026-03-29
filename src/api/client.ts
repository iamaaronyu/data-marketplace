type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>
type ResponseInterceptor = (response: Response) => Response | Promise<Response>

interface RequestConfig extends RequestInit {
  params?: Record<string, string | number | boolean>
}

class ApiClient {
  private baseURL: string
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  addRequestInterceptor(fn: RequestInterceptor) {
    this.requestInterceptors.push(fn)
  }

  addResponseInterceptor(fn: ResponseInterceptor) {
    this.responseInterceptors.push(fn)
  }

  private buildURL(path: string, params?: Record<string, string | number | boolean>): string {
    const url = this.baseURL + path
    if (!params) return url
    const qs = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) qs.append(k, String(v))
    })
    const str = qs.toString()
    return str ? `${url}?${str}` : url
  }

  private async runRequestInterceptors(config: RequestConfig): Promise<RequestConfig> {
    let cfg = { ...config }
    for (const fn of this.requestInterceptors) {
      cfg = (await fn(cfg)) ?? cfg
    }
    return cfg
  }

  private async runResponseInterceptors(response: Response): Promise<Response> {
    let res = response
    for (const fn of this.responseInterceptors) {
      res = (await fn(res)) ?? res
    }
    return res
  }

  async get<T>(path: string, params?: Record<string, string | number | boolean>): Promise<T> {
    const url = this.buildURL(path, params)
    let config = await this.runRequestInterceptors({
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    const response = await fetch(url, config)
    const processed = await this.runResponseInterceptors(response)
    if (!processed.ok) throw new Error(`HTTP ${processed.status}: ${processed.statusText}`)
    return processed.json()
  }

  async post<T>(path: string, body?: unknown, params?: Record<string, string | number | boolean>): Promise<T> {
    const url = this.buildURL(path, params)
    let config = await this.runRequestInterceptors({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
    const response = await fetch(url, config)
    const processed = await this.runResponseInterceptors(response)
    if (!processed.ok) throw new Error(`HTTP ${processed.status}: ${processed.statusText}`)
    return processed.json()
  }
}

export const gmsClient = new ApiClient('/gms')
