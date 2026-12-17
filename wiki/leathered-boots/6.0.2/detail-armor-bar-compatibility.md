# Armor Detail Bar compatibility

## What is Detail Armor Bar?

Detail Armor Bar is a Fabric client-sided mod that improves the graphic of the armor bar based on the armor equipped by the player.   
You can learn more about it [here](https://github.com/RedLime/DetailArmorBar).

## Detail Armor Bar API

It's highly recommended to read thoroughly [Detail Armor Bar API documentation](https://github.com/RedLime/DetailArmorBar/wiki/For-Developer-(API-Document)).

## Eased registration

Leathered Boots provides an easy way to register your own custom leathered boots to Detail Armor Bar API.  
In the class `DetailArmorBar` (from Leathered Boots) you'll find the `register(Function<LeatheredBootsItem, ArmorBarTexture>, LeatheredBootsItem...)` method, to be called inside your `ClientModLoader`. The first parameter is a function used to map each of the passed `LeatheredBootsItem`s to a corresponding `ArmorBarTexture`.  
The `ArmorBarTexture` record is simply a wrapper around `ArmorBarRenderManager` from Detail Armor Bar. For this reason, the rationale behind its instantiation follows [Detail Armor Bar API documentation](https://github.com/RedLime/DetailArmorBar/wiki/For-Developer-(API-Document)#render-option).
