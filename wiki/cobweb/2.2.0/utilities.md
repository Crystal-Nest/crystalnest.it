# Utilities

## In-game ID retrival

For both blocks and items, Cobweb provides a shorthand to retrieve their in-game IDs (e.g. `Blocks.DIRT` -> `minecraft:dirt`).  

Blocks:
- `BlockUtils#getKey(Block)`  
  Returns the in-game ID of the given block as a `Identifier`.
- `BlockUtils#getStringKey(Block)`  
  Returns the in-game ID of the given block as a string.

Items:
- `ItemUtils#getKey(Item)`  
  Returns the in-game ID of the given item as a `Identifier`.
- `ItemUtils#getStringKey(Item)`  
  Returns the in-game ID of the given item as a string.

## Platform queries

Use `it.crystalnest.cobweb.api.platform.PlatformQueries` from common code on Fabric and NeoForge. The `Platform`, `PhysicalSide`, and `Environment` enums are in `it.crystalnest.cobweb.platform.model`.

| Method | Result |
| --- | --- |
| `loader()` | The active loader as a `Platform`. |
| `physicalSide()` | `PhysicalSide.CLIENT` or `PhysicalSide.DEDICATED_SERVER`. |
| `environment()` | `Environment.DEVELOPMENT` or `Environment.PRODUCTION`. |
| `isDevelopment()` | Whether the active loader reports a development environment. |
| `isModLoaded(modId)` | Whether the mod is loaded in this game instance. |
| `loadedModIds()` | A sorted, unmodifiable list of the IDs reported by the local loader. |
| `modVersion(modId)` | The loader's version string, or an empty optional if the mod is absent. |

The physical side describes which game process is running. An integrated server runs inside the Minecraft client, so `physicalSide()` also returns `PhysicalSide.CLIENT` on the integrated server thread in singleplayer. Use `Level#isClientSide()` when checking which logical side owns a level.

Mod queries are available once the loader makes its mod list available during initialization.

## Functional interfaces

Cobweb's `QuadriFunction<T, U, V, W, R>` is the four-argument counterpart of Java's `BiFunction`. Apache Commons Lang provides `TriFunction` for three-argument callbacks. [BiFunction Javadoc](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/function/BiFunction.html) · [TriFunction Javadoc](https://commons.apache.org/proper/commons-lang/apidocs/org/apache/commons/lang3/function/TriFunction.html)

Call `apply` to run the callback, or use `andThen` to transform its result while keeping the same four inputs.

```java
import it.crystalnest.cobweb.api.function.QuadriFunction;
import net.minecraft.resources.Identifier;

QuadriFunction<String, String, String, String, Identifier> textureId =
  (namespace, directory, name, extension) -> Identifier.fromNamespaceAndPath(namespace, directory + "/" + name + "." + extension);

String id = textureId.andThen(Identifier::toString).apply("example", "textures/item", "gem", "png");
// example:textures/item/gem.png
```
