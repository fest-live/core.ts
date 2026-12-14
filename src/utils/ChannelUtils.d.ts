/**
 * Channel utilities for managing communication channels
 */
/**
 * Channel registry for managing multiple channels
 */
export declare class ChannelRegistry {
    private channels;
    private listeners;
    /**
     * Register a channel
     */
    register<T>(name: string, channel: T): T;
    /**
     * Get a registered channel
     */
    get<T>(name: string): T | undefined;
    /**
     * Check if a channel is registered
     */
    has(name: string): boolean;
    /**
     * Unregister a channel
     */
    unregister(name: string): boolean;
    /**
     * Listen for channel registration/unregistration
     */
    onChannelChange(name: string, listener: (channel: any) => void): () => void;
    /**
     * Get all registered channel names
     */
    getChannelNames(): string[];
    /**
     * Clear all channels and listeners
     */
    clear(): void;
}
/**
 * Singleton channel registry instance
 */
export declare const globalChannelRegistry: ChannelRegistry;
/**
 * Create a typed channel proxy
 */
export declare function createChannelProxy<T extends Record<string, any>>(channel: any, methods: (keyof T)[]): T;
/**
 * Channel health monitoring
 */
export declare class ChannelHealthMonitor {
    private healthChecks;
    private intervals;
    private healthStatus;
    /**
     * Register a health check for a channel
     */
    registerHealthCheck(channelName: string, healthCheck: () => Promise<boolean>, intervalMs?: number): void;
    /**
     * Get health status of a channel
     */
    isHealthy(channelName: string): boolean;
    /**
     * Get all health statuses
     */
    getAllHealthStatuses(): Record<string, boolean>;
    /**
     * Stop monitoring a channel
     */
    stopMonitoring(channelName: string): void;
    /**
     * Stop all monitoring
     */
    stopAllMonitoring(): void;
}
/**
 * Singleton health monitor instance
 */
export declare const globalChannelHealthMonitor: ChannelHealthMonitor;
//# sourceMappingURL=ChannelUtils.d.ts.map