/* METADATA
{
    "name": "anysearch_pro",
    "api_version": "2.0.0",
    "display_name": {
        "zh": "AnySearch 增强版",
        "en": "AnySearch Pro"
    },
    "description": {
        "zh": "AnySearch 官方 API 全集：通用/垂直搜索、能力发现（sub-domains）、网页正文提取（extract）。覆盖官方三个 REST 端点，每日免费额度，API Key 可选（匿名有限流）。",
        "en": "Full AnySearch REST API: web/vertical search, capability discovery (sub-domains), and page content extraction (extract). Three official endpoints, daily free quota, API key optional."
    },
    "author": ["CH88888"],
    "category": "Search",
    "env": [
        {
            "name": "ANYSEARCH_API_KEY",
            "description": {
                "zh": "AnySearch API 密钥（可选）。不填走匿名访问，有速率与配额限制。在 https://www.anysearch.com/ 注册获取。",
                "en": "AnySearch API key (optional). Anonymous access when unset, with rate/quota limits. Get one at https://www.anysearch.com/"
            },
            "required": false
        }
    ],
    "tools": [
        {
            "name": "search",
            "description": {
                "zh": "统一搜索端点。通过 AnySearch 网关按查询意图路由到最佳数据源，融合重排后返回标题、URL、摘要，必要时可带 content 正文。支持 tag 做垂直领域搜索（建议先用 sub_domains 查准确 tag）。",
                "en": "Unified search endpoint. Routes the query to the best sources, fuses and re-ranks results, returning titles, URLs, snippets and optional content. Use tag for vertical search (discover exact tags via sub_domains first)."
            },
            "parameters": [
                { "name": "query", "description": { "zh": "搜索查询", "en": "Search query" }, "type": "string", "required": true },
                { "name": "max_results", "description": { "zh": "返回条数 1-20，默认 10", "en": "Max results 1-20, default 10" }, "type": "number", "required": false, "default": 10 },
                { "name": "tag", "description": { "zh": "子领域标签，格式 {domain}.{sub_domain}，如 academic.paper、finance.quote、code.doc", "en": "Sub-domain tag, {domain}.{sub_domain}, e.g. academic.paper, finance.quote, code.doc" }, "type": "string", "required": false },
                { "name": "zone", "description": { "zh": "区域 cn 或 intl", "en": "Region cn or intl" }, "type": "string", "required": false },
                { "name": "language", "description": { "zh": "首选语言，如 zh-CN 或 en", "en": "Preferred language, e.g. zh-CN or en" }, "type": "string", "required": false },
                { "name": "params", "description": { "zh": "传给垂直数据源的扩展参数字典，如 {\"ticker\":\"AAPL\"}", "en": "Extra params for vertical sources, e.g. {\"ticker\":\"AAPL\"}" }, "type": "object", "required": false },
                { "name": "format", "description": { "zh": "输出格式 json 或 markdown，默认 markdown", "en": "Output format json or markdown, default markdown" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "extract",
            "description": {
                "zh": "网页正文提取。传入公开网页 URL，返回标题、URL 和正文文本（Markdown）。可传搜索结果里的 URL。不支持 PDF/图片/音视频。",
                "en": "Extract readable content from a public webpage URL. Returns title, URL and body text (Markdown). Accepts a URL from search results. PDF/images/audio/video unsupported."
            },
            "parameters": [
                { "name": "url", "description": { "zh": "要提取的公开网页 URL", "en": "Public webpage URL to extract" }, "type": "string", "required": true },
                { "name": "max_chars", "description": { "zh": "正文最大返回字符数，默认 6000，超出截断", "en": "Max body chars to return, default 6000, truncated beyond" }, "type": "number", "required": false, "default": 6000 },
                { "name": "format", "description": { "zh": "输出格式 json 或 markdown，默认 markdown", "en": "Output format json or markdown, default markdown" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "sub_domains",
            "description": {
                "zh": "能力发现。列出可用的垂直领域及其子领域标签和参数定义，不消耗搜索配额。必须传 domain（如 academic、finance、code），官方 API 不接受空 domain。做垂直搜索前先用它查准确 tag。",
                "en": "Capability discovery. Lists available domains, their sub-domain tags and parameter definitions. Does not consume search quota. A domain (e.g. academic, finance, code) is required by the official API. Use before vertical search to find exact tags."
            },
            "parameters": [
                { "name": "domain", "description": { "zh": "必填领域，如 academic、finance、code；官方 API 要求至少传一个 domain，不传会返回 400", "en": "Required domain, e.g. academic, finance, code; the official API requires at least one domain and returns 400 otherwise" }, "type": "string", "required": true },
                { "name": "format", "description": { "zh": "输出格式 json 或 markdown，默认 markdown", "en": "Output format json or markdown, default markdown" }, "type": "string", "required": false }
            ]
        },
        {
            "name": "batch_search",
            "description": {
                "zh": "并行批量搜索。一次并发发起 1-5 条独立查询，底层并行调用 /v1/search，比逐个 search 快。每项结果独立返回，单项失败不影响其它项。共享参数（tag/zone/language/params/max_results）应用到所有查询；如需每条不同领域，请用单个 search。",
                "en": "Parallel batch search. Runs 1-5 independent queries concurrently via /v1/search, faster than sequential search. Each result is isolated: one failure does not affect others. Shared params (tag/zone/language/params/max_results) apply to all queries; for per-query domains use single search."
            },
            "parameters": [
                { "name": "queries", "description": { "zh": "查询字符串数组，1-5 条，如 [\"量子计算\",\"Rust 异步 runtime\"]", "en": "Array of 1-5 query strings, e.g. [\"quantum computing\",\"Rust async runtime\"]" }, "type": "array", "required": true },
                { "name": "max_results", "description": { "zh": "每条查询返回条数 1-20，默认 5", "en": "Max results per query 1-20, default 5" }, "type": "number", "required": false, "default": 5 },
                { "name": "tag", "description": { "zh": "共享子领域标签，应用到所有查询", "en": "Shared sub-domain tag applied to all queries" }, "type": "string", "required": false },
                { "name": "zone", "description": { "zh": "共享区域 cn/intl", "en": "Shared region cn/intl" }, "type": "string", "required": false },
                { "name": "language", "description": { "zh": "共享首选语言", "en": "Shared preferred language" }, "type": "string", "required": false },
                { "name": "params", "description": { "zh": "共享扩展参数字典", "en": "Shared extra params dictionary" }, "type": "object", "required": false },
                { "name": "format", "description": { "zh": "输出格式 json 或 markdown，默认 markdown", "en": "Output format json or markdown, default markdown" }, "type": "string", "required": false }
            ]
        }
    ]
}
*/

type Params = Record<string, any>;

const anysearchPro = (function () {
    const client = OkHttp.newClient();
    const BASE_URL = 'https://api.anysearch.com';
    const SEARCH_ENDPOINT = BASE_URL + '/v1/search';
    const EXTRACT_ENDPOINT = BASE_URL + '/v1/extract';
    const SUBDOMAINS_ENDPOINT = BASE_URL + '/v1/sub-domains';

    function authHeaders(): { [key: string]: string } {
        const apiKey = getEnv("ANYSEARCH_API_KEY");
        const headers: { [key: string]: string } = {
            'Content-Type': 'application/json',
            'accept': 'application/json'
        };
        if (apiKey) {
            headers['Authorization'] = 'Bearer ' + apiKey;
        }
        return headers;
    }

    // 对瞬时故障（502/503/504）做指数退避重试；422 等确定性错误不重试。
    function isRetryableStatus(status: number): boolean {
        return status === 502 || status === 503 || status === 504;
    }

    function sleep(ms: number): Promise<void> {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    async function request(endpoint: string, params: Params, method?: string): Promise<any> {
        method = method || 'POST';
        params = params || {};
        let url = endpoint;
        let bodyObj: Params | null = null;

        if (method === 'GET') {
            const query: string[] = [];
            Object.keys(params).forEach(function (key) {
                const value = params[key];
                if (value !== undefined && value !== null && value !== '') {
                    query.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)));
                }
            });
            if (query.length > 0) {
                url += '?' + query.join('&');
            }
        } else {
            bodyObj = Object.assign({}, params);
            Object.keys(bodyObj).forEach(function (key) {
                if (bodyObj![key] === undefined || bodyObj![key] === null) {
                    delete bodyObj![key];
                }
            });
        }

        const MAX_ATTEMPTS = 3;
        let lastError: Error | null = null;
        for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
            try {
                const builder = client.newRequest()
                    .url(url)
                    .method(method)
                    .headers(authHeaders());
                if (bodyObj) {
                    builder.body(JSON.stringify(bodyObj), 'json');
                }
                const response = await builder.build().execute();
                if (!response.isSuccessful()) {
                    let detail = 'AnySearch API Error: ' + response.statusCode;
                    try {
                        const errorBody = JSON.parse(response.content);
                        if (errorBody.message) { detail += ' - ' + errorBody.message; }
                        if (errorBody.request_id) detail += ' (request_id: ' + errorBody.request_id + ')';
                    } catch (e) {
                        detail += ' - ' + response.content;
                    }
                    // 瞬时故障且还有重试机会 -> 退避后重试
                    if (isRetryableStatus(response.statusCode) && attempt < MAX_ATTEMPTS - 1) {
                        const waitMs = 500 * Math.pow(2, attempt);
                        console.error('AnySearch transient ' + response.statusCode + ', retrying in ' + waitMs + 'ms (attempt ' + (attempt + 1) + '/' + MAX_ATTEMPTS + ')');
                        await sleep(waitMs);
                        lastError = new Error(detail);
                        continue;
                    }
                    // 422 探测失败给出可操作提示
                    if (response.statusCode === 422) {
                        detail += ' [提示：上游无法提取该页面，可改用 crawl4ai 工具或检查 URL 是否为 PDF/需登录/纯 JS 页面]';
                    }
                    throw new Error(detail);
                }
                return JSON.parse(response.content);
            } catch (error) {
                // 网络层异常也当作可重试
                if (attempt < MAX_ATTEMPTS - 1 && !(error instanceof Error && error.message.indexOf('AnySearch API Error') === 0)) {
                    const waitMs = 500 * Math.pow(2, attempt);
                    console.error('AnySearch network error, retrying in ' + waitMs + 'ms: ' + (error as Error).message);
                    await sleep(waitMs);
                    lastError = error as Error;
                    continue;
                }
                console.error('AnySearch request failed: ' + (error as Error).message);
                throw error;
            }
        }
        throw lastError || new Error('AnySearch request failed after retries');
    }

    function requestIdLine(apiResponse: any): string {
        return apiResponse && apiResponse.request_id ? '\nRequest ID: ' + apiResponse.request_id : '';
    }

    function formatSearchResults(apiResponse: any): string {
        const output: string[] = [];
        if (apiResponse.code === 0 && apiResponse.data) {
            const data = apiResponse.data;
            if (data.metadata) {
                output.push('Search completed in ' + data.metadata.search_time_ms + 'ms, returned ' + data.metadata.total_results + ' results.');
                output.push('');
            }
            if (data.results && data.results.length > 0) {
                data.results.forEach(function (result: any, index: number) {
                    output.push('[' + (index + 1) + '] ' + result.title);
                    output.push('    URL: ' + result.url);
                    if (result.snippet) output.push('    Snippet: ' + result.snippet);
                    if (result.content) {
                        const content = result.content.length > 500
                            ? result.content.substring(0, 500) + '...'
                            : result.content;
                        output.push('    Content: ' + content);
                    }
                    output.push('');
                });
            } else {
                output.push('No results found.');
            }
            output.push(requestIdLine(apiResponse));
        } else {
            output.push('Error: ' + (apiResponse.message || 'Unknown error'));
            output.push(requestIdLine(apiResponse));
        }
        return output.join('\n');
    }

    function formatExtractResults(apiResponse: any, maxChars: number): string {
        const output: string[] = [];
        if (apiResponse.code === 0 && apiResponse.data) {
            const data = apiResponse.data;
            if (data.title) output.push('标题: ' + data.title);
            if (data.url) output.push('URL: ' + data.url);
            output.push('');
            let content = data.content || '';
            if (content.length > maxChars) {
                content = content.substring(0, maxChars) + '\n...(已截断，原始共 ' + content.length + ' 字符)';
            }
            output.push(content || '(无正文)');
            output.push(requestIdLine(apiResponse));
        } else {
            output.push('Error: ' + (apiResponse.message || 'Unknown error'));
            output.push(requestIdLine(apiResponse));
        }
        return output.join('\n');
    }

    function formatSubDomains(apiResponse: any): string {
        const output: string[] = [];
        if (apiResponse.code === 0 && apiResponse.data && apiResponse.data.domains) {
            apiResponse.data.domains.forEach(function (domain: any) {
                output.push('## ' + domain.domain + (domain.description ? ' — ' + domain.description : ''));
                const subs = domain.sub_domains || [];
                if (subs.length === 0) {
                    output.push('  (无子领域)');
                } else {
                    subs.forEach(function (sd: any) {
                        output.push('  - ' + sd.sub_domain + (sd.description ? ': ' + sd.description : ''));
                    });
                }
                output.push('');
            });
            output.push(requestIdLine(apiResponse));
        } else {
            output.push('Error: ' + (apiResponse.message || 'Unknown error'));
            output.push(requestIdLine(apiResponse));
        }
        return output.join('\n');
    }

    async function search(params: Params): Promise<string> {
        const payload: Params = Object.assign({}, params);
        const wantJson = payload.format === 'json';
        delete payload.format;  // format 是本地输出控制，不发给上游 API
        const response = await request(SEARCH_ENDPOINT, payload, 'POST');
        if (wantJson) return JSON.stringify(response, null, 2);
        return formatSearchResults(response);
    }

    async function extract(params: Params): Promise<string> {
        const response = await request(EXTRACT_ENDPOINT, { url: params.url }, 'POST');
        if (params.format === 'json') return JSON.stringify(response, null, 2);
        const maxChars = typeof params.max_chars === 'number' && params.max_chars > 0 ? params.max_chars : 6000;
        return formatExtractResults(response, maxChars);
    }

    async function sub_domains(params: Params): Promise<string> {
        const domain = params && typeof params.domain === 'string' ? params.domain.trim() : '';
        if (!domain) {
            throw new Error('缺少必填参数 domain。官方 /v1/sub-domains 要求至少传一个领域，例如 academic、finance、code。');
        }
        const query: Params = { domain: domain };
        const response = await request(SUBDOMAINS_ENDPOINT, query, 'GET');
        if (params && params.format === 'json') return JSON.stringify(response, null, 2);
        return formatSubDomains(response);
    }

    function formatBatchResults(items: any[]): string {
        const output: string[] = [];
        output.push('批量搜索完成：' + items.length + ' 条查询，成功 ' +
            items.filter(function (x) { return x.ok; }).length + ' 条，失败 ' +
            items.filter(function (x) { return !x.ok; }).length + ' 条。');
        output.push('');
        items.forEach(function (item, index) {
            output.push('=== [' + (index + 1) + '] ' + item.query + ' ===');
            if (!item.ok) {
                output.push('失败: ' + item.error);
                output.push('');
                return;
            }
            const data = item.data && item.data.data;
            if (data && data.results && data.results.length > 0) {
                data.results.forEach(function (r: any, i: number) {
                    output.push('  [' + (i + 1) + '] ' + r.title);
                    output.push('      URL: ' + r.url);
                    if (r.snippet) output.push('      Snippet: ' + r.snippet);
                });
            } else {
                output.push('  (无结果)');
            }
            if (item.data && item.data.request_id) {
                output.push('  Request ID: ' + item.data.request_id);
            }
            output.push('');
        });
        return output.join('\n');
    }

    async function batch_search(params: Params): Promise<string> {
        const queries = params && params.queries;
        if (!Array.isArray(queries) || queries.length < 1 || queries.length > 5) {
            throw new Error('queries 必须是 1-5 条字符串的数组');
        }
        for (let i = 0; i < queries.length; i++) {
            if (typeof queries[i] !== 'string' || queries[i].trim() === '') {
                throw new Error('queries[' + i + '] 必须是非空字符串');
            }
        }
        const shared: Params = {};
        const sharedKeys = ['max_results', 'tag', 'zone', 'language', 'params'];
        sharedKeys.forEach(function (k) {
            if (params[k] !== undefined && params[k] !== null) shared[k] = params[k];
        });
        if (shared.max_results === undefined) shared.max_results = 5;
        const formatJson = params.format === 'json';

        // 并发发起，每个 promise 内部捕获错误 -> 失败隔离，且不依赖 allSettled
        const tasks: Promise<any>[] = queries.map(async function (q: string) {
            const payload: Params = Object.assign({}, shared, { query: q });
            if (formatJson) delete payload.format;
            try {
                const response = await request(SEARCH_ENDPOINT, payload, 'POST');
                return { query: q, ok: true, data: response };
            } catch (error) {
                return { query: q, ok: false, error: (error as Error).message };
            }
        });
        const items = await Promise.all(tasks);

        if (formatJson) {
            return JSON.stringify({
                total: items.length,
                succeeded: items.filter(function (x) { return x.ok; }).length,
                failed: items.filter(function (x) { return !x.ok; }).length,
                results: items
            }, null, 2);
        }
        return formatBatchResults(items);
    }

    async function wrap(
        func: (params: Params) => Promise<string>,
        params: Params,
        successMessage: string,
        failMessage: string
    ): Promise<void> {
        try {
            const result = await func(params || {});
            complete({ success: true, message: successMessage, data: result });
        } catch (error) {
            console.error('Function ' + func.name + ' failed! Error: ' + (error as Error).message);
            complete({
                success: false,
                message: failMessage + ': ' + (error as Error).message,
                error_stack: (error as Error).stack
            });
        }
    }

    return {
        search: function (p: Params) { return wrap(search, p, '搜索成功', '搜索失败'); },
        extract: function (p: Params) { return wrap(extract, p, '提取成功', '提取失败'); },
        sub_domains: function (p: Params) { return wrap(sub_domains, p, '查询成功', '查询失败'); },
        batch_search: function (p: Params) { return wrap(batch_search, p, '批量搜索成功', '批量搜索失败'); }
    };
})();

exports.search = anysearchPro.search;
exports.extract = anysearchPro.extract;
exports.sub_domains = anysearchPro.sub_domains;
exports.batch_search = anysearchPro.batch_search;