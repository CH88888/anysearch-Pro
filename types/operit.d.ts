/**
 * Operit2 脚本包运行时全局 API 的最小类型声明。
 * 仅覆盖 anysearch_pro 用到的部分，便于 TypeScript 编译期检查。
 * 运行时由 Operit2 QuickJS 宿主提供，不参与打包。
 */

interface OkHttpResponse {
    isSuccessful(): boolean;
    statusCode: number;
    content: string;
}

interface OkHttpRequestBuilder {
    url(url: string): OkHttpRequestBuilder;
    method(method: string): OkHttpRequestBuilder;
    headers(headers: { [key: string]: string }): OkHttpRequestBuilder;
    body(body: string, mediaType: string): OkHttpRequestBuilder;
    build(): { execute(): Promise<OkHttpResponse> };
}

interface OkHttpClient {
    newRequest(): OkHttpRequestBuilder;
}

declare const OkHttp: {
    newClient(): OkHttpClient;
};

/** 读取插件环境变量（如 ANYSEARCH_API_KEY），未设置时返回空。 */
declare function getEnv(name: string): string | null;

/** 脚本包统一回调：向宿主返回工具执行结果。 */
declare function complete(result: {
    success: boolean;
    message: string;
    data?: any;
    error_stack?: string;
}): void;

declare const console: {
    log(message: string): void;
    error(message: string): void;
    warn(message: string): void;
};

/** QuickJS 宿主定时器，用于重试退避。 */
declare function setTimeout(handler: () => void, timeout?: number): number;