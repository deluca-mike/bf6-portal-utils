import { Logging } from '../logging/index.ts';
/**
 * Priority levels for event handlers.
 * Lower numbers run earlier, higher numbers run later.
 * Custom numbers can also be used.
 */
export declare enum EventPriority {
    First = -100,
    Normal = 0,
    Last = 100,
}
declare namespace EventsTypes {
    /**
     * Map of each event name to its trigger function. Use for typed references to event payloads
     * (e.g. `Parameters<typeof Events.Type.OnPlayerDied>`) or dynamic dispatch. Prefer the channel API
     * (`Events.OnPlayerDied.subscribe(handler)`) for subscribe/trigger with full IntelliSense.
     */
    const Type: {
        readonly OngoingGlobal: typeof OngoingGlobal;
        readonly OnTickStart: typeof OnTickStart;
        readonly OnTickEnd: typeof OnTickEnd;
        readonly OngoingAreaTrigger: typeof OngoingAreaTrigger;
        readonly OngoingBlockingSphere: typeof OngoingBlockingSphere;
        readonly OngoingBomb: typeof OngoingBomb;
        readonly OngoingCapturePoint: typeof OngoingCapturePoint;
        readonly OngoingEmplacementSpawner: typeof OngoingEmplacementSpawner;
        readonly OngoingHQ: typeof OngoingHQ;
        readonly OngoingInteractPoint: typeof OngoingInteractPoint;
        readonly OngoingLootSpawner: typeof OngoingLootSpawner;
        readonly OngoingMCOM: typeof OngoingMCOM;
        readonly OngoingPlayer: typeof OngoingPlayer;
        readonly OngoingRingOfFire: typeof OngoingRingOfFire;
        readonly OngoingSector: typeof OngoingSector;
        readonly OngoingSpawner: typeof OngoingSpawner;
        readonly OngoingSpawnPoint: typeof OngoingSpawnPoint;
        readonly OngoingTeam: typeof OngoingTeam;
        readonly OngoingVehicle: typeof OngoingVehicle;
        readonly OngoingVehicleSpawner: typeof OngoingVehicleSpawner;
        readonly OngoingWaypointPath: typeof OngoingWaypointPath;
        readonly OngoingWorldIcon: typeof OngoingWorldIcon;
        readonly OnAIMoveToFailed: typeof OnAIMoveToFailed;
        readonly OnAIMoveToRunning: typeof OnAIMoveToRunning;
        readonly OnAIMoveToSucceeded: typeof OnAIMoveToSucceeded;
        readonly OnAIParachuteRunning: typeof OnAIParachuteRunning;
        readonly OnAIParachuteSucceeded: typeof OnAIParachuteSucceeded;
        readonly OnAIWaypointIdleFailed: typeof OnAIWaypointIdleFailed;
        readonly OnAIWaypointIdleRunning: typeof OnAIWaypointIdleRunning;
        readonly OnAIWaypointIdleSucceeded: typeof OnAIWaypointIdleSucceeded;
        readonly OnBombDropped: typeof OnBombDropped;
        readonly OnBombPickedUp: typeof OnBombPickedUp;
        readonly OnBombStateChanged: typeof OnBombStateChanged;
        readonly OnCapturePointCaptured: typeof OnCapturePointCaptured;
        readonly OnCapturePointCapturing: typeof OnCapturePointCapturing;
        readonly OnCapturePointLost: typeof OnCapturePointLost;
        readonly OnGameModeEnding: typeof OnGameModeEnding;
        readonly OnGameModeStarted: typeof OnGameModeStarted;
        readonly OnGolmudTrainStopped: typeof OnGolmudTrainStopped;
        readonly OnMandown: typeof OnMandown;
        readonly OnMCOMArmed: typeof OnMCOMArmed;
        readonly OnMCOMDefused: typeof OnMCOMDefused;
        readonly OnMCOMDestroyed: typeof OnMCOMDestroyed;
        readonly OnPlayerDamaged: typeof OnPlayerDamaged;
        readonly OnPlayerDeployed: typeof OnPlayerDeployed;
        readonly OnPlayerDied: typeof OnPlayerDied;
        readonly OnPlayerEarnedKill: typeof OnPlayerEarnedKill;
        readonly OnPlayerEarnedKillAssist: typeof OnPlayerEarnedKillAssist;
        readonly OnPlayerEmerged: typeof OnPlayerEmerged;
        readonly OnPlayerEnterAreaTrigger: typeof OnPlayerEnterAreaTrigger;
        readonly OnPlayerEnterCapturePoint: typeof OnPlayerEnterCapturePoint;
        readonly OnPlayerEnteredWater: typeof OnPlayerEnteredWater;
        readonly OnPlayerEnterVehicle: typeof OnPlayerEnterVehicle;
        readonly OnPlayerEnterVehicleSeat: typeof OnPlayerEnterVehicleSeat;
        readonly OnPlayerEnterVL7Cloud: typeof OnPlayerEnterVL7Cloud;
        readonly OnPlayerExitAreaTrigger: typeof OnPlayerExitAreaTrigger;
        readonly OnPlayerExitCapturePoint: typeof OnPlayerExitCapturePoint;
        readonly OnPlayerExitedWater: typeof OnPlayerExitedWater;
        readonly OnPlayerExitVehicle: typeof OnPlayerExitVehicle;
        readonly OnPlayerExitVehicleSeat: typeof OnPlayerExitVehicleSeat;
        readonly OnPlayerExitVL7Cloud: typeof OnPlayerExitVL7Cloud;
        readonly OnPlayerInteract: typeof OnPlayerInteract;
        readonly OnPlayerJoinGame: typeof OnPlayerJoinGame;
        readonly OnPlayerLeaveGame: typeof OnPlayerLeaveGame;
        readonly OnPlayerSubmerged: typeof OnPlayerSubmerged;
        readonly OnPlayerSwitchTeam: typeof OnPlayerSwitchTeam;
        readonly OnPlayerUIButtonEvent: typeof OnPlayerUIButtonEvent;
        readonly OnPlayerUndeploy: typeof OnPlayerUndeploy;
        readonly OnPortalGadgetAimStart: typeof OnPortalGadgetAimStart;
        readonly OnPortalGadgetAimStop: typeof OnPortalGadgetAimStop;
        readonly OnPortalGadgetFireStart: typeof OnPortalGadgetFireStart;
        readonly OnPortalGadgetFireStop: typeof OnPortalGadgetFireStop;
        readonly OnPortalGadgetLaserToggle: typeof OnPortalGadgetLaserToggle;
        readonly OnRayCastHit: typeof OnRayCastHit;
        readonly OnRayCastMissed: typeof OnRayCastMissed;
        readonly OnRevived: typeof OnRevived;
        readonly OnRingOfFireZoneSizeChange: typeof OnRingOfFireZoneSizeChange;
        readonly OnSpatialObjectDestroyed: typeof OnSpatialObjectDestroyed;
        readonly OnSpawnerSpawned: typeof OnSpawnerSpawned;
        readonly OnTimeLimitReached: typeof OnTimeLimitReached;
        readonly OnVehicleDestroyed: typeof OnVehicleDestroyed;
        readonly OnVehicleSpawned: typeof OnVehicleSpawned;
    };
    /**
     * Extract parameters from a function type.
     */
    type Parameters<T> = T extends (...args: infer P) => void ? P : never;
    /**
     * Trigger function types (single source of truth); same shape as Events.Type.
     */
    type Signature = typeof Type;
    /**
     * One of the trigger function names (a key from Events.Type).
     */
    type SignatureKey = keyof Signature;
    /**
     * One of the trigger functions (a value from Events.Type).
     */
    type TypeValue = Signature[SignatureKey];
    /**
     * Typed channel for a single event. Each event (e.g. `Events.OngoingInteractPoint`, `Events.OnPlayerDied`)
     * exposes this interface with `subscribe`, `unsubscribe`, and `trigger` typed to that event's payload.
     * @template K - Event name; handler and trigger args are inferred from the corresponding trigger function.
     */
    type Channel<K extends SignatureKey> = EventChannel<K>;
    /**
     * Map of each event name to its typed channel (`subscribe`, `unsubscribe`, `trigger`, `handlerCount`).
     * Merged onto the Events namespace so you get e.g. `Events.OngoingInteractPoint.subscribe(handler)`.
     */
    type ChannelsMap = {
        [K in SignatureKey]: K extends SignatureKey ? Channel<K> : never;
    };
    /**
     * Get the handler function type for a specific event type.
     * Handlers can be synchronous or asynchronous (returning void or Promise<void>).
     */
    type HandlerForType<T extends TypeValue> = T extends (...args: infer P) => void
        ? (...args: P) => void | Promise<void>
        : never;
    /**
     * Get the parameter tuple for a specific event type.
     */
    type EventParameters<T extends TypeValue> = T extends (...args: infer P) => void ? P : never;
    /**
     * Create a union of all possible handler types.
     * Handlers can be synchronous or asynchronous (returning void or Promise<void>).
     */
    type AllHandlers = {
        [K in SignatureKey]: Signature[K] extends (...args: infer P) => void
            ? (...args: P) => void | Promise<void>
            : never;
    }[SignatureKey];
    type TriggerWithChannel = TypeValue & {
        _channel?: EventChannel<SignatureKey>;
    };
}
declare class EventChannel<K extends EventsTypes.SignatureKey> {
    readonly typeValue: EventsTypes.Signature[K];
    handlers: EventsTypes.HandlerForType<EventsTypes.Signature[K]>[] | null;
    priorities: number[] | null;
    incompleteTriggers: number;
    logTimeout: number | null;
    constructor(typeValue: EventsTypes.Signature[K]);
    subscribe(handler: EventsTypes.HandlerForType<EventsTypes.Signature[K]>, priority?: number): () => void;
    unsubscribe(handler: EventsTypes.HandlerForType<EventsTypes.Signature[K]>): void;
    trigger(...args: EventsTypes.EventParameters<EventsTypes.Signature[K]>): void;
    handlerCount(): number;
}
declare class EventsImplementation {
    /**
     * The event types.
     */
    static readonly Type: {
        readonly OngoingGlobal: typeof OngoingGlobal;
        readonly OnTickStart: typeof OnTickStart;
        readonly OnTickEnd: typeof OnTickEnd;
        readonly OngoingAreaTrigger: typeof OngoingAreaTrigger;
        readonly OngoingBlockingSphere: typeof OngoingBlockingSphere;
        readonly OngoingBomb: typeof OngoingBomb;
        readonly OngoingCapturePoint: typeof OngoingCapturePoint;
        readonly OngoingEmplacementSpawner: typeof OngoingEmplacementSpawner;
        readonly OngoingHQ: typeof OngoingHQ;
        readonly OngoingInteractPoint: typeof OngoingInteractPoint;
        readonly OngoingLootSpawner: typeof OngoingLootSpawner;
        readonly OngoingMCOM: typeof OngoingMCOM;
        readonly OngoingPlayer: typeof OngoingPlayer;
        readonly OngoingRingOfFire: typeof OngoingRingOfFire;
        readonly OngoingSector: typeof OngoingSector;
        readonly OngoingSpawner: typeof OngoingSpawner;
        readonly OngoingSpawnPoint: typeof OngoingSpawnPoint;
        readonly OngoingTeam: typeof OngoingTeam;
        readonly OngoingVehicle: typeof OngoingVehicle;
        readonly OngoingVehicleSpawner: typeof OngoingVehicleSpawner;
        readonly OngoingWaypointPath: typeof OngoingWaypointPath;
        readonly OngoingWorldIcon: typeof OngoingWorldIcon;
        readonly OnAIMoveToFailed: typeof OnAIMoveToFailed;
        readonly OnAIMoveToRunning: typeof OnAIMoveToRunning;
        readonly OnAIMoveToSucceeded: typeof OnAIMoveToSucceeded;
        readonly OnAIParachuteRunning: typeof OnAIParachuteRunning;
        readonly OnAIParachuteSucceeded: typeof OnAIParachuteSucceeded;
        readonly OnAIWaypointIdleFailed: typeof OnAIWaypointIdleFailed;
        readonly OnAIWaypointIdleRunning: typeof OnAIWaypointIdleRunning;
        readonly OnAIWaypointIdleSucceeded: typeof OnAIWaypointIdleSucceeded;
        readonly OnBombDropped: typeof OnBombDropped;
        readonly OnBombPickedUp: typeof OnBombPickedUp;
        readonly OnBombStateChanged: typeof OnBombStateChanged;
        readonly OnCapturePointCaptured: typeof OnCapturePointCaptured;
        readonly OnCapturePointCapturing: typeof OnCapturePointCapturing;
        readonly OnCapturePointLost: typeof OnCapturePointLost;
        readonly OnGameModeEnding: typeof OnGameModeEnding;
        readonly OnGameModeStarted: typeof OnGameModeStarted;
        readonly OnGolmudTrainStopped: typeof OnGolmudTrainStopped;
        readonly OnMandown: typeof OnMandown;
        readonly OnMCOMArmed: typeof OnMCOMArmed;
        readonly OnMCOMDefused: typeof OnMCOMDefused;
        readonly OnMCOMDestroyed: typeof OnMCOMDestroyed;
        readonly OnPlayerDamaged: typeof OnPlayerDamaged;
        readonly OnPlayerDeployed: typeof OnPlayerDeployed;
        readonly OnPlayerDied: typeof OnPlayerDied;
        readonly OnPlayerEarnedKill: typeof OnPlayerEarnedKill;
        readonly OnPlayerEarnedKillAssist: typeof OnPlayerEarnedKillAssist;
        readonly OnPlayerEmerged: typeof OnPlayerEmerged;
        readonly OnPlayerEnterAreaTrigger: typeof OnPlayerEnterAreaTrigger;
        readonly OnPlayerEnterCapturePoint: typeof OnPlayerEnterCapturePoint;
        readonly OnPlayerEnteredWater: typeof OnPlayerEnteredWater;
        readonly OnPlayerEnterVehicle: typeof OnPlayerEnterVehicle;
        readonly OnPlayerEnterVehicleSeat: typeof OnPlayerEnterVehicleSeat;
        readonly OnPlayerEnterVL7Cloud: typeof OnPlayerEnterVL7Cloud;
        readonly OnPlayerExitAreaTrigger: typeof OnPlayerExitAreaTrigger;
        readonly OnPlayerExitCapturePoint: typeof OnPlayerExitCapturePoint;
        readonly OnPlayerExitedWater: typeof OnPlayerExitedWater;
        readonly OnPlayerExitVehicle: typeof OnPlayerExitVehicle;
        readonly OnPlayerExitVehicleSeat: typeof OnPlayerExitVehicleSeat;
        readonly OnPlayerExitVL7Cloud: typeof OnPlayerExitVL7Cloud;
        readonly OnPlayerInteract: typeof OnPlayerInteract;
        readonly OnPlayerJoinGame: typeof OnPlayerJoinGame;
        readonly OnPlayerLeaveGame: typeof OnPlayerLeaveGame;
        readonly OnPlayerSubmerged: typeof OnPlayerSubmerged;
        readonly OnPlayerSwitchTeam: typeof OnPlayerSwitchTeam;
        readonly OnPlayerUIButtonEvent: typeof OnPlayerUIButtonEvent;
        readonly OnPlayerUndeploy: typeof OnPlayerUndeploy;
        readonly OnPortalGadgetAimStart: typeof OnPortalGadgetAimStart;
        readonly OnPortalGadgetAimStop: typeof OnPortalGadgetAimStop;
        readonly OnPortalGadgetFireStart: typeof OnPortalGadgetFireStart;
        readonly OnPortalGadgetFireStop: typeof OnPortalGadgetFireStop;
        readonly OnPortalGadgetLaserToggle: typeof OnPortalGadgetLaserToggle;
        readonly OnRayCastHit: typeof OnRayCastHit;
        readonly OnRayCastMissed: typeof OnRayCastMissed;
        readonly OnRevived: typeof OnRevived;
        readonly OnRingOfFireZoneSizeChange: typeof OnRingOfFireZoneSizeChange;
        readonly OnSpatialObjectDestroyed: typeof OnSpatialObjectDestroyed;
        readonly OnSpawnerSpawned: typeof OnSpawnerSpawned;
        readonly OnTimeLimitReached: typeof OnTimeLimitReached;
        readonly OnVehicleDestroyed: typeof OnVehicleDestroyed;
        readonly OnVehicleSpawned: typeof OnVehicleSpawned;
    };
    /**
     * The event priority levels.
     */
    static readonly EventPriority: typeof EventPriority;
    /**
     * The logging levels.
     */
    static readonly LogLevel: typeof Logging.LogLevel;
    private constructor();
    private static getChannel;
    /**
     * Attaches a logger and defines a minimum log level and whether to attempt to append a string form of the error to
     * the text of the log message.
     * @param log - The logger function: `(formattedText, error?) => void | Promise<void>`. `error` is the same value
     *              passed to `log()` (if any), for inspection (e.g. `instanceof Error`, `stack`). `formattedText` may
     *              also include ` - Error: …` when `includeRawError` is true.
     * @param logLevel - The minimum log level to use.
     * @param includeRawError - When true and `log()` receives an error, attempts to append a string form of the error
     *                          to the text of the log message.
     */
    static setLogging(
        log?: (text: string, error?: unknown) => Promise<void> | void,
        logLevel?: Logging.LogLevel,
        includeRawError?: boolean
    ): void;
    /**
     * Subscribe to an event.
     * @param type - The event type to subscribe to.
     * @param handler - The handler function to call when the event is triggered.
     * @param priority - The priority of the handler (e.g. `EventPriority.First`, `EventPriority.Normal`, `EventPriority.Last`, or custom number). Lower numbers run earlier. Defaults to `EventPriority.Normal` (0).
     * @returns A function to unsubscribe from the event.
     */
    static subscribe<T extends EventsTypes.TypeValue>(
        type: T,
        handler: EventsTypes.HandlerForType<T>,
        priority?: number
    ): () => void;
    /**
     * Unsubscribe from an event.
     * @param type - The event type to unsubscribe from.
     * @param handler - The handler function that was subscribed.
     */
    static unsubscribe<T extends EventsTypes.TypeValue>(type: T, handler: EventsTypes.HandlerForType<T>): void;
    /**
     * Triggers an event.
     * @param type - The event type to trigger.
     * @param args - The arguments to pass to the handler function.
     */
    static trigger<T extends EventsTypes.TypeValue>(type: T, ...args: EventsTypes.EventParameters<T>): void;
    /**
     * Return the number of handlers currently subscribed to an event.
     * @param type - The event type to query.
     * @returns Count of subscribed handlers (0 if none).
     */
    static handlerCount<T extends EventsTypes.TypeValue>(type: T): number;
}
export declare const Events: typeof EventsImplementation & EventsTypes.ChannelsMap;
export declare function OngoingGlobal(): void;
export declare function OnTickStart(): void;
export declare function OnTickEnd(): void;
export declare function OngoingAreaTrigger(areaTrigger: mod.AreaTrigger): void;
export declare function OngoingBlockingSphere(blockingSphere: mod.BlockingSphere): void;
export declare function OngoingBomb(bomb: mod.Bomb): void;
export declare function OngoingCapturePoint(capturePoint: mod.CapturePoint): void;
export declare function OngoingEmplacementSpawner(emplacementSpawner: mod.EmplacementSpawner): void;
export declare function OngoingHQ(hq: mod.HQ): void;
export declare function OngoingInteractPoint(interactPoint: mod.InteractPoint): void;
export declare function OngoingLootSpawner(lootSpawner: mod.LootSpawner): void;
export declare function OngoingMCOM(mcom: mod.MCOM): void;
export declare function OngoingPlayer(player: mod.Player): void;
export declare function OngoingRingOfFire(ringOfFire: mod.RingOfFire): void;
export declare function OngoingSector(sector: mod.Sector): void;
export declare function OngoingSpawner(spawner: mod.Spawner): void;
export declare function OngoingSpawnPoint(spawnPoint: mod.SpawnPoint): void;
export declare function OngoingTeam(team: mod.Team): void;
export declare function OngoingVehicle(vehicle: mod.Vehicle): void;
export declare function OngoingVehicleSpawner(vehicleSpawner: mod.VehicleSpawner): void;
export declare function OngoingWaypointPath(waypointPath: mod.WaypointPath): void;
export declare function OngoingWorldIcon(worldIcon: mod.WorldIcon): void;
export declare function OnAIMoveToFailed(player: mod.Player): void;
export declare function OnAIMoveToRunning(player: mod.Player): void;
export declare function OnAIMoveToSucceeded(player: mod.Player): void;
export declare function OnAIParachuteRunning(player: mod.Player): void;
export declare function OnAIParachuteSucceeded(player: mod.Player): void;
export declare function OnAIWaypointIdleFailed(player: mod.Player): void;
export declare function OnAIWaypointIdleRunning(player: mod.Player): void;
export declare function OnAIWaypointIdleSucceeded(player: mod.Player): void;
export declare function OnBombDropped(bomb: mod.Bomb, player: mod.Player): void;
export declare function OnBombPickedUp(bomb: mod.Bomb, player: mod.Player): void;
export declare function OnBombStateChanged(bomb: mod.Bomb, state: mod.BombState): void;
export declare function OnCapturePointCaptured(capturePoint: mod.CapturePoint): void;
export declare function OnCapturePointCapturing(capturePoint: mod.CapturePoint): void;
export declare function OnCapturePointLost(capturePoint: mod.CapturePoint): void;
export declare function OnGameModeEnding(): void;
export declare function OnGameModeStarted(): void;
export declare function OnGolmudTrainStopped(reason: mod.GolmudTrainStopReason): void;
export declare function OnMandown(player: mod.Player, otherPlayer: mod.Player): void;
export declare function OnMCOMArmed(mcom: mod.MCOM): void;
export declare function OnMCOMDefused(mcom: mod.MCOM): void;
export declare function OnMCOMDestroyed(mcom: mod.MCOM): void;
export declare function OnPlayerDamaged(
    damagedPlayer: mod.Player,
    damagingPlayer: mod.Player,
    damageType: mod.DamageType,
    weapon: mod.WeaponUnlock
): void;
export declare function OnPlayerDeployed(player: mod.Player): void;
export declare function OnPlayerDied(
    victim: mod.Player,
    killer: mod.Player,
    deathType: mod.DeathType,
    weapon: mod.WeaponUnlock
): void;
export declare function OnPlayerEarnedKill(
    killer: mod.Player,
    victim: mod.Player,
    deathType: mod.DeathType,
    weapon: mod.WeaponUnlock
): void;
export declare function OnPlayerEarnedKillAssist(assistingPlayer: mod.Player, victim: mod.Player): void;
export declare function OnPlayerEmerged(player: mod.Player): void;
export declare function OnPlayerEnterAreaTrigger(player: mod.Player, areaTrigger: mod.AreaTrigger): void;
export declare function OnPlayerEnterCapturePoint(player: mod.Player, capturePoint: mod.CapturePoint): void;
export declare function OnPlayerEnteredWater(player: mod.Player): void;
export declare function OnPlayerEnterVehicle(player: mod.Player, vehicle: mod.Vehicle): void;
export declare function OnPlayerEnterVehicleSeat(player: mod.Player, vehicle: mod.Vehicle, seat: mod.Object): void;
export declare function OnPlayerEnterVL7Cloud(player: mod.Player, cloud: mod.VL7Cloud): void;
export declare function OnPlayerExitAreaTrigger(player: mod.Player, areaTrigger: mod.AreaTrigger): void;
export declare function OnPlayerExitCapturePoint(player: mod.Player, capturePoint: mod.CapturePoint): void;
export declare function OnPlayerExitedWater(player: mod.Player): void;
export declare function OnPlayerExitVehicle(player: mod.Player, vehicle: mod.Vehicle): void;
export declare function OnPlayerExitVehicleSeat(player: mod.Player, vehicle: mod.Vehicle, seat: mod.Object): void;
export declare function OnPlayerExitVL7Cloud(player: mod.Player, cloud: mod.VL7Cloud): void;
export declare function OnPlayerInteract(player: mod.Player, interactPoint: mod.InteractPoint): void;
export declare function OnPlayerJoinGame(player: mod.Player): void;
export declare function OnPlayerLeaveGame(playerId: number): void;
export declare function OnPlayerSubmerged(player: mod.Player): void;
export declare function OnPlayerSwitchTeam(player: mod.Player, team: mod.Team): void;
export declare function OnPlayerUIButtonEvent(
    player: mod.Player,
    uiWidget: mod.UIWidget,
    uiButtonEvent: mod.UIButtonEvent
): void;
export declare function OnPlayerUndeploy(player: mod.Player): void;
export declare function OnPortalGadgetAimStart(player: mod.Player): void;
export declare function OnPortalGadgetAimStop(player: mod.Player): void;
export declare function OnPortalGadgetFireStart(player: mod.Player): void;
export declare function OnPortalGadgetFireStop(player: mod.Player): void;
export declare function OnPortalGadgetLaserToggle(player: mod.Player, toggle: boolean): void;
export declare function OnRayCastHit(player: mod.Player, point: mod.Vector, normal: mod.Vector): void;
export declare function OnRayCastMissed(player: mod.Player): void;
export declare function OnRevived(revivedPlayer: mod.Player, revivingPlayer: mod.Player): void;
export declare function OnRingOfFireZoneSizeChange(ringOfFire: mod.RingOfFire, number: number): void;
export declare function OnSpatialObjectDestroyed(eventNumber: number): void;
export declare function OnSpawnerSpawned(player: mod.Player, spawner: mod.Spawner): void;
export declare function OnTimeLimitReached(): void;
export declare function OnVehicleDestroyed(vehicle: mod.Vehicle): void;
export declare function OnVehicleSpawned(vehicle: mod.Vehicle): void;
export {};
