# API usage

## `CustomPortalChecker`

`CustomPortalChecker` is a utility interface used within the mod itself, but that can prove useful for other mods too.

It's essentially an interface applied via mixins to the Vanilla `PortalShape` class, adding a single instance method, `ResourceKey<Level> dimension()`, that can be used to query the dimension the referenced portal structure is linked to (Nether portals included).  
To access this method via a `PortalShape` instance, you can safely cast it to `CustomPortalChecker`.

`CustomPortalChecker` also provides several static utility methods that can be accessed directly through the interface itself:

- `ResourceKey<Level> getPortalDimension(Level, BlockPos)`:  
  Returns the Custom Dimension related to the Custom Portal found at the given position in the given `Level`.

- `boolean isPortalForDimension(Level, BlockPos, ResourceKey<Level>)`:  
  Checks whether the Portal at the given position in the given `Level` is for the specified dimension.

- `boolean isPortalForDimension(Level, BlockPos, ResourceLocation)`:  
  Checks whether the Portal at the given position in the given `Level` is for the specified dimension.

- `boolean isCustomPortal(Level, BlockPos)`:  
  Checks whether there is a Custom Portal in the given `Level` at the given position.

- `List<ResourceKey<Level>> getDimensionsWithCustomPortal(ServerLevel)`:  
  Returns the list of dimensions with a Custom Portal Frame.

- `boolean hasCustomPortalFrame(Level)`:  
  Returns whether the given dimension has a Custom Portal Frame.

- `boolean hasCustomPortalFrame(ResourceKey<Level> dimension)`:  
  Returns whether the given dimension has a Custom Portal Frame.

- `TagKey<Block> getCustomPortalFrameTag(ResourceKey<Level>)`:  
  Returns the Block Tag for the Custom Portal Frame related to the specified dimension.

- `Block getCustomPortalFrameBlock(Level level)`:  
  Returns a random Block for the Custom Portal Frame related to the given dimension.

- `hasCustomPortalIgniter(Level)`:  
  Returns whether the given dimension has a Custom Portal Igniter item.

- `hasCustomPortalIgniter(ResourceKey<Level>)`:  
  Returns whether the given dimension has a Custom Portal Igniter item.

- `getCustomPortalIgniterTag(ResourceKey<Level>)`:  
  Returns the Item Tag for the Custom Portal Igniter item related to the given dimension.

- `getCustomPortalIgniterItems(ResourceKey<Level>)`:  
  Returns an Optional HolderSet.Named of Items from the Custom Portal Igniter Item Tag related to the given dimension.  
  Unlike the Custom Portal Frame Block Tag, the Custom Portal Igniter Item Tag is optional. Thus, it might not exist, so this method returns an Optional.  
  If the value exists, the HolderSet.Named object allows to retrieve any Item assigned to the Item Tag.
