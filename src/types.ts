/**
 * LogsRPC interface (from worker-logs service)
 * Defined locally since worker-logs isn't a published package
 */
export interface LogsRPC {
  info(
    appId: string,
    message: string,
    context?: Record<string, unknown>
  ): Promise<void>;
  warn(
    appId: string,
    message: string,
    context?: Record<string, unknown>
  ): Promise<void>;
  error(
    appId: string,
    message: string,
    context?: Record<string, unknown>
  ): Promise<void>;
  debug(
    appId: string,
    message: string,
    context?: Record<string, unknown>
  ): Promise<void>;
}

/**
 * Logger interface for request-scoped logging
 */
export interface Logger {
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
  debug(message: string, context?: Record<string, unknown>): void;
}

/**
 * Environment bindings for Cloudflare Worker (matches wrangler.jsonc)
 */
export interface Env {
  // D1 database — event storage
  DB: D1Database;
  // KV namespace — indexer state and chainhook IDs
  INDEXER_KV: KVNamespace;
  // Service binding to worker-logs RPC, typed loosely to avoid complex Service<> generics
  LOGS?: unknown;
  // Deployment environment identifier
  ENVIRONMENT?: string;
  // Admin token for lens management endpoints (POST /lenses, PUT /lenses/:lens)
  ADMIN_TOKEN?: string;
  // Bearer token Chainhooks sends on webhook deliveries (wrangler secret put CHAINHOOK_SECRET)
  CHAINHOOK_SECRET?: string;
  // Hiro API key — used by the scheduled handler for chainhook health checks
  HIRO_API_KEY?: string;
}

/**
 * Variables stored in Hono context by middleware
 */
export interface AppVariables {
  requestId: string;
  logger: Logger;
}

/**
 * KV-stored health record for the chainhook delivery source.
 * Key: "source_health:chainhook"
 */
export interface SourceHealthEntry {
  /** ISO timestamp of the most recent webhook delivery */
  last_delivery_at: string;
  /** Block height from the last apply block seen (0 if no apply blocks yet) */
  last_block_height: number;
  /** Cumulative count of webhook deliveries received */
  total_deliveries: number;
  /** Cumulative count of apply blocks processed */
  total_blocks_applied: number;
  /** Cumulative count of rollback blocks processed */
  total_blocks_rolled_back: number;
}

// Re-export domain types from the types/ subdirectory.
// Consumers can import from either 'src/types' or 'src/types/index'.
export * from "./types/index";
