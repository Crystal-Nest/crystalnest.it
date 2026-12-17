# (Neo)Forge events

## Events

All 4 events extend `ForgeHarvestEvent`/`NeoForgeHarvestEvent`, which means that by subscribing to it you will receive all HWE events.  
In turn, that abstract class extends `PlayerInteractEvent`, thus by subscribing to the latter you will also receive all HWE events.

Only `HarvestCheckEvent` and `HarvestDropsEvent` are marked as _cancelable_.
