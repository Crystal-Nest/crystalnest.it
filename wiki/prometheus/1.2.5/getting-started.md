# Getting started

## Add as a dependency

Since Prometheus is built on a MultiLoader environment, you can depend on it regardless of whether you use a MultiLoader environment too or not.  

###### Note: if you're not using a MultiLoader environment, the root `build.gradle` and the loader-specific `build.gradle` are the same, and you don't need Prometheus common module.

### Add required Maven repositories

In your root `build.gradle` add the following repositories:
```groovy
repositories {
  // Crystal Nest repository where Prometheus is hosted.
  exclusiveContent {
    forRepository {
      maven {
        name = "Crystal Nest"
        url = "https://maven.crystalnest.it"
      }
    }
    filter {
      includeGroup "it.crystalnest"
    }
  }
}
```

### Specify Prometheus version

In your `gradle.properties` add this line:
```groovy
prometheus_version = 1.2.5
```
Make sure to point to the latest version for the specific Minecraft version.

### Import Prometheus common module

In your common `build.gradle` add the following dependency:
```groovy
dependencies {
  implementation "it.crystalnest:prometheus-common:$minecraft_version-$prometheus_version"
}
```

### Import Prometheus loader-specific modules

<details> 
  <summary>Fabric</summary>

  In your fabric `build.gradle` add the following dependency:
  ```groovy
  dependencies {
    modImplementation "it.crystalnest:prometheus-fabric:$minecraft_version-$prometheus_version"
  }
  ```
</details>

<details> 
  <summary>NeoForge</summary>

  In your neoforge `build.gradle` add the following dependency:
  ```groovy
  dependencies {
    implementation "it.crystalnest:prometheus-neoforge:$minecraft_version-$prometheus_version"
  }
  ```
</details>

### Declare Prometheus dependency

Depending on the mod loader, you need to declare Prometheus dependency in different ways.

<details> 
  <summary>Fabric</summary>

  In your `fabric.mods.json` add the following dependency:
  ```json
  "depends": {
    "prometheus": "^${prometheus_version}"
  }
  ```
  Otherwise, if Prometheus is not strictly required, add this instead:
  ```json
  "suggests": {
    "prometheus": "^${prometheus_version}"
  }
  ```
</details>

<details> 
  <summary>NeoForge</summary>

  In your `neoforge.mods.toml` add the following dependency:
  ```toml
  [[dependencies.${mod_id}]]
    modId = "prometheus"
    # Change this to "optional" if Prometheus is not required.
    type = "required"
    versionRange = "[${prometheus_version},)"
    ordering = "AFTER"
    side = "BOTH"
  ```
</details>
