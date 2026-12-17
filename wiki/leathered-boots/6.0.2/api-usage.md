# API usage

## Leathered Boots

### Since 1.21.3

Leathered Boots are the same as their non-leathered counterparts, with the added benefits of enabling the wearer to walk on powder snow and preventing freezing. These boots are implemented by the `LeatheredBootsItem` class.  
NeoForge more specialized subclass has been removed entirely.

`LeatheredBootsItem` is a subclass of `ArmorItem` and receives an `ArmorMaterial`.  
There is no need to register new `ArmorMaterial`s, as they became simple data classes used internally to set item properties.

Make sure you **do not** create a custom leathered `ArmorMaterial`, but use the original `ArmorMaterial` when registering your `LeatheredBootsItem`s.

### Since 1.21

Leathered Boots are the same as their non-leathered counterparts, with the added benefits of enabling the wearer to walk on powder snow and preventing freezing. These boots are implemented by the `LeatheredBootsItem` class.  
For NeoForge, there is a specialized subclass of `LeatheredBootsItem` that overrides a few interface methods.

`LeatheredBootsItem` is now a subclass of `ArmorItem` and uses an `ArmorMaterial`.  
`LeatheredArmorMaterial` has been removed, however a new instance of `ArmorMaterial` is registered internally along with each `LeatheredBootsItem`, copying all the properties of the `ArmorMaterial` used by their non-leathered counterparts.

Make sure you **do not** create a custom leathered `ArmorMaterial`, but use the original `ArmorMaterial` when registering your `LeatheredBootsItem`s.

### Before 1.21

Leathered Boots are the same as their non-leathered counterparts, with the added benefits of enabling the wearer to walk on powder snow and preventing freezing. These boots are implemented by the `LeatheredBootsItem` class.  
For Forge/NeoForge, there is a specialized subclass of `LeatheredBootsItem` that overrides a few interface methods.

`LeatheredBootsItem` is a subclass of `DyeableArmorItem`, but instead of using `ArmorMaterial`, it's based on `LeatheredArmorMaterial`.  
You can retrieve the `LeatheredArmorMaterial` from a `LeatheredBootsItem` instance by calling the `getMaterial()` method.

`LeatheredArmorMaterial` is a subclass of `ArmorMaterial` and is created by passing an existing `ArmorMaterial` to it. The only difference is that the `name` property of `LeatheredArmorMaterial` is modified to `"leathered_" + armorMaterial.getName()`, all other values are copied from the given armor material.

When registering your leathered boots, you don't need to manually create `LeatheredArmorMaterial` instances; you can use your existing `ArmorMaterial`s. If you use an `ArmorMaterial`, the corresponding `LeatheredArmorMaterial` is automatically created and used. Therefore, `LeatheredArmorMaterial`s and `ArmorMaterial`s are interchangeable when registering leathered boots.

## Registering

### Since 1.21.3

The registration method is very similar to the one introduced with 1.21, but the `durabilityFactor` parameter has been removed since it's now included with the `ArmorMaterial`, and instead of `Holder<ArmorMaterial>` it's just `ArmorMaterial`.

<details>
  <summary>Show code</summary>

```java
// Your class to register your mod items
public final class ItemRegistry {
  /**
   * {@link LeatheredBootsManager.BootsRegister} for leathered boots.
   */
  private static final LeatheredBootsManager.BootsRegister LEATHERED_BOOTS = LeatheredBootsManager.register(Constants.MOD_ID);

  /**
   * {@link LeatheredBootsItem} for your custom boots.
   */
  public static final CobwebEntry<LeatheredBootsItem> LEATHERED_CUSTOM_BOOTS = LEATHERED_BOOTS.register("custom", CustomArmorMaterials.MY_ARMOR_MATERIAL);

  /**
   * {@link LeatheredBootsItem} for your custom, fire-resistant boots.
   */
  public static final CobwebEntry<LeatheredBootsItem> LEATHERED_CUSTOM_FIREPROOF_BOOTS = LEATHERED_BOOTS.register("custom_fireproof", CustomArmorMaterials.MY_FIREPROOF_ARMOR_MATERIAL, true);

  /**
   * Needs to be called to load the class and register.
   */
  public static void register() {}
}
```
```java
public final class CommonModLoader {
  /**
   * Initialize common operations across loaders.
   */
  public static void init() {
    ItemRegistry.register();
  }
}
```
</details>

### Since 1.21

Registering leathered boots for 1.21 is a bit different compared to older versions:  

* Leathered boots must be registered one at a time.
* When you register one, make sure the name you pass is the same used for your armor material, and that the durability factor is the same as your armor set boots.

<details>
  <summary>Show code</summary>

```java
// Your class to register your mod items
public final class ItemRegistry {
  /**
   * {@link LeatheredBootsManager.BootsRegister} for leathered boots.
   */
  private static final LeatheredBootsManager.BootsRegister LEATHERED_BOOTS = LeatheredBootsManager.register(Constants.MOD_ID);

  /**
   * {@link LeatheredBootsItem} for your custom boots.
   * Instead of saving it as a CobwebEntry, you can use a Supplier or a Holder.
   */
  public static final CobwebEntry<LeatheredBootsItem> LEATHERED_CUSTOM_BOOTS = LEATHERED_BOOTS.register("custom", 30, CustomArmorMaterials.MY_ARMOR_MATERIAL);

  /**
   * {@link LeatheredBootsItem} for your custom, fire-resistant boots.
   * Instead of saving it as a CobwebEntry, you can use a Supplier or a Holder.
   */
  public static final CobwebEntry<LeatheredBootsItem> LEATHERED_CUSTOM_FIREPROOF_BOOTS = LEATHERED_BOOTS.register("custom_fireproof", 30, true, CustomArmorMaterials.MY_FIREPROOF_ARMOR_MATERIAL);

  /**
   * Needs to be called to load the class and register.
   */
  public static void register() {}
}
```
```java
public final class CommonModLoader {
  /**
   * Initialize common operations across loaders.
   */
  public static void init() {
    ItemRegistry.register();
  }
}
```
</details>

### Before 1.21

Assuming you already have your custom armor pieces, boots in particular, and thus the `ArmorMaterial` they are made of, registering leathered boots is as easy as calling `registerBoots` in the common module:

<details>
  <summary>Show code</summary>

```java
// Your class to register your mod items
public final class ItemRegistry {
  public static void register() {
    // Register all boots made of materials that are **not** fire-resistant.
    LeatheredBootsManager.registerBoots(
      Constants.MOD_ID, // Use your mod ID here.
      CustomArmorMaterials.MY_ARMOR_MATERIAL
      // Optionally other of your armor materials for other pair of boots
    );

    // Register all boots made of materials that are fire resistant.
    LeatheredBootsManager.registerBoots(
      Constants.MOD_ID, // Use your mod ID here.
      true,
      CustomArmorMaterials.MY_FIREPROOF_ARMOR_MATERIAL
      // Optionally other of your armor materials for other pair of boots
    );
  }
}
```
```java
public final class CommonModLoader {
  /**
   * Initialize common operations across loaders.
   */
  public static void init() {
    ItemRegistry.register();
  }
}
```
</details>

That's it! Now your own leathered boots will be available in game, and when an entity wears them, it will be able to walk on powder snow and won't take freezing damage!
All leathered boots from all mods will be in the same tab of the creative menu.

When registering one or more leathered boots, `registerBoots` will return a `Supplier<LeatheredBootsItem>` for each registered leathered boots.

## `LeatheredBootsManager`

`LeatheredBootsManager` is the core class of LB API, providing methods to register leathered boots (as instructed above) and various utility functions detailed below:

* `getBoots`:  
  This method, along with its overloads, can be used to:  
  - Retrieve the list of all registered leathered boots.
  - Get the list of leathered boots registered by a specific mod.
  - Obtain a specific pair of leathered boots.
* `getBootsStack`:  
  Similar to `getBoots`, this method and its overloads serve to:
  - Retrieve the list of all registered leathered boots as `ItemStack`s.
  - Get the list of leathered boots registered by a specific mod as `ItemStack`s.
  - Obtain a specific pair of leathered boots as an `ItemStack`.
* `getKey`:  
  This method returns the `ResourceLocation` associated with a specific pair of leathered boots.  
  Removed since `1.21`.
* `getModIds`:  
  This method returns the list of all mods that have registered at least one pair of leathered boots.
