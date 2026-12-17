# Fire Registration

## Registering

To make the API aware of your custom fire you need to register it.  
Registration must be done in your mod loader class to work properly.

Let's break down in small steps how registering is done:
1. Creating a `Fire`:  
  A `Fire` instance is nothing more than a representation of your fire within the API.  
  You need to register one to make the API aware of your fire and handle its behaviors.

2. Getting a `Fire.Builder`:  
  To create a `Fire` instance you need a `Fire.Builder`.  
  To get one simply call `FireManager#fireBuilder()` and pass your [Fire Type](https://github.com/Crystal-Nest/prometheus/wiki/Fire#fire-type).

3. Tweaking the `Fire`:  
  The `Fire` about to be built will be constructed using the Fire Type provided to the `Fire.Builder` during initialization or reset.  
  However you may want to change some other properties from their default value, for example the damage. More on this below.

4. Building the `Fire`:  
  It's as simple as calling `Fire.Builder#build()`.

5. Registering the `Fire`:  
  Once you have built your `Fire` instance, pass it as parameter to `FireManager#registerFire(Fire)`.

Here is a simple example of registering two different `Fire`s:
```java
public final class CommonModLoader {
  /**
   * Initialize common operations across loaders.
   */
  public static void init() {
    Fire.Builder fireBuilder = FireManager.fireBuilder(new ResourceLocation(Constants.MOD_ID, "custom_fire"));
    FireManager.registerFire(fireBuilder.setLight(12).setDamage(3).build());
    fireBuilder.reset("healing_fire");
    FireManager.registerFire(fireBuilder.setDamage(-2).setInvertHealAndHarm(true).build());
  }
}
```

It's also possible, and suggested, to save and reuse a single `FireBuilder` instance if you have to register multiple fires. `FireBuilder#reset()` can be used to reset each value to its default. If you use the `FireBuilder#reset(String)` overload, like in the example, the Mod Id will not be reset.  
Trying to register multiple Fires with the same Fire Id won't throw, but only the first `Fire` will be registered and an error will be logged for the other ones.

## Fire Builder

Here's a description of each `Fire.Builder` method, one by one with detailed explanation and also a description of the related `Fire` property:

* `setLight(int)`:  
  _Related property: `Fire#light`, emitted light level by fire related blocks such as fire source, campfire, torch, and lantern._  
  Sets the light level, defaults to `15`.  
  Effective only on blocks registered via Prometheus API.

* `setDamage(float)`:  
  _Related property: `Fire#damage`, fire damage per second._  
  Sets the damage, defaults to `1.0F`.  
  The damage can be either positive or negative. Positive hurts, negative heals, `0` does nothing.  
  What just said can change when applied to undead mobs such as zombies and skeleton as explained below.  

* `setInvertHealAndHarm(boolean)`:  
  _Related property: `Fire#invertHealAndHarm`, whether to invert harm and heal for mobs that have potion effects inverted (e.g. undead)._  
  Sets the flag for inverting heal and harm for undeads, defaults to `false`.  
  Determines whether to invert heal and harm for undeads:  
  |  Damage  |  Flag   | Effect                                   |
  |:---------|:--------|:-----------------------------------------|
  | Positive | `false` | Hurts all entities                       |
  | Positive | `true`  | Hurts normal entities, heals undead mobs |
  | Negative | `false` | Heals all entities                       |
  | Negative | `true`  | Heals normal entities, hurts undead mobs |

* `setCanRainDouse(boolean)`:  
  _Related property: `Fire#canRainDouse`, whether rain can douse the Fire._  
  Sets the flag for allowing rain to douse the fire, defaults to `false`.  
  Effective only on fire source blocks registered via Prometheus API.

* `setOnCampfire()`:  
  _Related property: `Fire#onCampfireGetter`, `DamageSource` getter for when the entity takes damage from a campfire._  
  Sets the `onCampfireGetter` `DamageSource` getter, defaults to `Fire.Builder#DEFAULT_ON_CAMPFIRE_GETTER`.

* `setInFire()`:  
  _Related property: `Fire#inFireGetter`, `DamageSource` getter for when the entity is in or on a block providing fire._  
  Sets the `inFireGetter` `DamageSource` getter, defaults to `Fire.Builder#DEFAULT_IN_FIRE_GETTER`.

* `setOnFire()`:  
  _Related property: `Fire#onFireGetter`, `DamageSource` getter for when the entity is burning._  
  Sets the `onFireGetter` `DamageSource` getter, defaults to `Fire.Builder#DEFAULT_ON_FIRE_GETTER`.

* `setComponent(Fire.Component<?, ?>, ResourceLocation)` / `removeComponent(Fire.Component<?, ?>)`:  
  _Related property: `Fire#components`, map of all Fire Components._  
  Changes the value of the specified Fire Component or removes it from the Fire map.  
  Read more about these in the [dedicated section](https://github.com/Crystal-Nest/prometheus/wiki/Fire-Components).

* `setBehavior(Predicate<Entity>)` / `setBehavior(Consumer<Entity>)`:  
  _Related property: `Fire#behavior`, custom behavior to apply before the entity takes damage or heals._  
  Sets the custom Fire behavior, either with an explicit return or with an implicit `true`.  
  The return value determines whether the default hurt/heal behavior should still apply.  
  Read more about this in the [dedicated section](https://github.com/Crystal-Nest/prometheus/wiki/Using-the-API#fire-behavior).

* `reset(ResourceLocation)` / `reset(String, String)` / `reset(String)`:  
  Resets all current values in the `Fire.Builder` to their default.  
  The `reset(String)` overload will not reset the Mod Id, useful if you need to register multiple fires of the same mod.

* `build()`:  
  Returns a new `Fire` instance to register.

## Registering another mod's fire

Once registering is done, everything is set for the Fire to work properly.  
This means you can also register another mod's fire and it will work as well!  
However, make sure all the [Client](https://github.com/Crystal-Nest/prometheus/wiki/Client-resources) and [Server](https://github.com/Crystal-Nest/prometheus/wiki/Server-resources) resources are there, possibly adding the missing ones.

If your mod's aim is **only** to register other mods `Fire`s, you might consider using [Data Driven Fires](https://github.com/Crystal-Nest/prometheus/wiki/Data-Driven-Fires).
